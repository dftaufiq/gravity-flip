// Automated playtest for GRAVITY FLIP: WIN (autoplay), LOSE (no input), restart.
// Collects console errors/exceptions too. Usage: node playtest.mjs <game-url>
import { spawn } from 'node:child_process';
const CHROME = '/home/hatch/.cache/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-linux64/chrome-headless-shell';
const PORT = 9334;
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const url = process.argv[2];
const chrome = spawn(CHROME, [`--remote-debugging-port=${PORT}`, '--no-sandbox', '--disable-gpu', '--hide-scrollbars', '--window-size=1280,720', '--mute-audio', 'about:blank'], { stdio: 'ignore' });
const errors = [];
try {
  for (let i = 0; i < 60; i++) { try { const r = await fetch(`http://127.0.0.1:${PORT}/json/version`); if (r.ok) break; } catch {} await sleep(250); }
  async function page(u) {
    const r = await fetch(`http://127.0.0.1:${PORT}/json/new?${encodeURIComponent(u)}`, { method: 'PUT' });
    const t = await r.json();
    const ws = new WebSocket(t.webSocketDebuggerUrl);
    await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
    let id = 0; const pending = new Map(); const handlers = {};
    ws.onmessage = (ev) => { const m = JSON.parse(ev.data); if (m.id && pending.has(m.id)) { const p = pending.get(m.id); pending.delete(m.id); m.error ? p.rej(new Error(JSON.stringify(m.error))) : p.res(m.result); } else if (m.method && handlers[m.method]) handlers[m.method](m.params); };
    const send = (method, params = {}) => new Promise((res, rej) => { const i = ++id; pending.set(i, { res, rej }); ws.send(JSON.stringify({ id: i, method, params })); });
    const evl = async (e) => { const x = await send('Runtime.evaluate', { expression: e, returnByValue: true, awaitPromise: true }); if (x.exceptionDetails) throw new Error(JSON.stringify(x.exceptionDetails)); return x.result.value; };
    await send('Page.enable'); await send('Runtime.enable'); await send('Log.enable');
    handlers['Log.entryAdded'] = (p) => { if (p.entry.level === 'error') errors.push('log:' + p.entry.text + ' ' + (p.entry.url || '')); };
    handlers['Runtime.exceptionThrown'] = (p) => errors.push('exception:' + JSON.stringify(p.exceptionDetails).slice(0, 300));
    handlers['Runtime.consoleAPICalled'] = (p) => { if (p.type === 'error') errors.push('console.error:' + p.args.map(a => a.value ?? a.description ?? '').join(' ')); };
    return { evl, send, close: () => { try { ws.close(); } catch {} } };
  }
  async function pollState(p, maxMs) {
    const t0 = Date.now();
    while (Date.now() - t0 < maxMs) {
      const s = JSON.parse(await p.evl(`JSON.stringify({state:window.__game.state,lives:window.__game.lives,orbs:window.__game.orbs,score:window.__game.score,flips:window.__game.flips})`));
      if (s.state === 'win' || s.state === 'over') return { ...s, ms: Date.now() - t0 };
      await sleep(400);
    }
    const s = JSON.parse(await p.evl(`JSON.stringify({state:window.__game.state,lives:window.__game.lives,orbs:window.__game.orbs,score:window.__game.score,flips:window.__game.flips})`));
    return { ...s, ms: Date.now() - t0, timeout: true };
  }
  // TEST A — WIN via autoplay
  const a = await page(url + '?autoplay=1&seed=7');
  await sleep(1500);
  const win = await pollState(a, 40000);
  console.log('TEST A WIN:', JSON.stringify(win));
  a.close();
  // TEST B — LOSE with no input
  const b = await page(url + '?seed=7');
  await sleep(1200);
  await b.evl(`window.__game.start()`);
  const lose = await pollState(b, 40000);
  console.log('TEST B LOSE:', JSON.stringify(lose));
  // TEST C — restart after game over
  await b.evl(`window.__game.start()`);
  await sleep(1200);
  const re = JSON.parse(await b.evl(`JSON.stringify({state:window.__game.state,lives:window.__game.lives,orbs:window.__game.orbs})`));
  console.log('TEST C RESTART:', JSON.stringify(re));
  b.close();
  console.log('CONSOLE ERRORS:', errors.length ? JSON.stringify(errors, null, 1) : 'none (0 errors)');
} finally {
  chrome.kill('SIGKILL');
}
