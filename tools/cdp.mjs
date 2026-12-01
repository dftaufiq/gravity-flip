// Minimal CDP driver using Node's built-in WebSocket (Node 22+).
// Usage:
//   node cdp.mjs shot <url> <out.png> [waitMs] [width] [height]
//   node cdp.mjs cast <url> <outdir> <seconds> [extra query]
//   node cdp.mjs eval <url> <js-expr> [waitMs]
// It launches chrome-headless-shell from the Playwright cache on port 9333.
import { spawn, execSync } from 'node:child_process';
import { writeFileSync, mkdirSync, existsSync } from 'node:fs';

const CHROME = process.env.CHROME_BIN ||
  '/home/hatch/.cache/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-linux64/chrome-headless-shell';
const PORT = 9333;

function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

async function launchChrome() {
  const proc = spawn(CHROME, [
    `--remote-debugging-port=${PORT}`, '--no-sandbox', '--disable-gpu',
    '--hide-scrollbars', '--window-size=1280,720', '--mute-audio', 'about:blank',
  ], { stdio: 'ignore' });
  for (let i = 0; i < 60; i++) {
    try {
      const r = await fetch(`http://127.0.0.1:${PORT}/json/version`);
      if (r.ok) return proc;
    } catch { /* not up yet */ }
    await sleep(250);
  }
  throw new Error('chrome did not start');
}

async function newTarget(url) {
  const r = await fetch(`http://127.0.0.1:${PORT}/json/new?${encodeURIComponent(url)}`, { method: 'PUT' });
  if (!r.ok) throw new Error('new target failed: ' + r.status);
  return r.json();
}

class CDP {
  constructor(wsUrl) { this.ws = new WebSocket(wsUrl); this.id = 0; this.pending = new Map(); this.handlers = {}; }
  async open() {
    await new Promise((res, rej) => { this.ws.onopen = res; this.ws.onerror = rej; });
    this.ws.onmessage = (ev) => {
      const m = JSON.parse(ev.data);
      if (m.id && this.pending.has(m.id)) { const { res, rej } = this.pending.get(m.id); this.pending.delete(m.id); m.error ? rej(new Error(JSON.stringify(m.error))) : res(m.result); }
      else if (m.method && this.handlers[m.method]) this.handlers[m.method](m.params);
    };
  }
  send(method, params = {}) {
    const id = ++this.id;
    return new Promise((res, rej) => { this.pending.set(id, { res, rej }); this.ws.send(JSON.stringify({ id, method, params })); });
  }
  on(method, fn) { this.handlers[method] = fn; }
  async eval(expr) { const r = await this.send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true }); if (r.exceptionDetails) throw new Error('eval failed: ' + JSON.stringify(r.exceptionDetails)); return r.result.value; }
  close() { try { this.ws.close(); } catch {} }
}

async function withPage(url, fn) {
  const chrome = await launchChrome();
  try {
    const target = await newTarget(url);
    const cdp = new CDP(target.webSocketDebuggerUrl);
    await cdp.open();
    await cdp.send('Page.enable');
    await cdp.send('Runtime.enable');
    await cdp.send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 720, deviceScaleFactor: 1, mobile: false });
    await sleep(1200);
    const out = await fn(cdp);
    return out;
  } finally {
    chrome.kill('SIGKILL');
  }
}

const mode = process.argv[2];
if (mode === 'shot') {
  const [, , , url, out, waitMs = '1500', w = '1280', h = '720'] = process.argv;
  await withPage(url, async (cdp) => {
    await sleep(+waitMs);
    const shot = await cdp.send('Page.captureScreenshot', { format: 'png' });
    writeFileSync(out, Buffer.from(shot.data, 'base64'));
    console.log('shot saved', out);
  });
} else if (mode === 'cast') {
  const [, , , url, outdir, seconds = '20'] = process.argv;
  mkdirSync(outdir, { recursive: true });
  await withPage(url, async (cdp) => {
    let n = 0; const started = Date.now();
    const frames = [];
    cdp.on('Page.screencastFrame', async (p) => {
      frames.push({ n: n++, t: Date.now() - started, data: p.data, sessionId: p.sessionId });
      await cdp.send('Page.screencastFrameAck', { sessionId: p.sessionId }).catch(() => {});
    });
    await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 78, everyNthFrame: 2, maxWidth: 1280, maxHeight: 720 });
    const dur = +seconds * 1000;
    let lastState = '';
    while (Date.now() - started < dur) {
      await sleep(500);
      try { lastState = await cdp.eval(`JSON.stringify({state:window.__game?.state,lives:window.__game?.lives,orbs:window.__game?.orbs,score:window.__game?.score})`); } catch {}
      const s = JSON.parse(lastState || '{}');
      if (s.state === 'win' || s.state === 'over') { await sleep(2500); break; }
    }
    await cdp.send('Page.stopScreencast').catch(() => {});
    await sleep(400);
    for (const f of frames) writeFileSync(`${outdir}/f${String(f.n).padStart(4, '0')}.jpg`, Buffer.from(f.data, 'base64'));
    writeFileSync(`${outdir}/times.json`, JSON.stringify({ frames: frames.map(f => ({ n: f.n, t: f.t })), seconds: (Date.now() - started) / 1000 }));
    console.log(JSON.stringify({ frames: frames.length, seconds: (Date.now() - started) / 1000, lastState }));
  });
} else if (mode === 'eval') {
  const [, , , url, expr, waitMs = '1500'] = process.argv;
  await withPage(url, async (cdp) => {
    await sleep(+waitMs);
    console.log(JSON.stringify(await cdp.eval(expr)));
  });
} else {
  console.log('usage: shot|cast|eval ...');
  process.exit(2);
}
