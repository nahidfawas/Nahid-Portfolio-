// Run after npm run build. Requires Microsoft Edge on Windows.
import { spawn } from 'node:child_process';
import { mkdtemp, mkdir, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';

const edge = process.env.EDGE_PATH || 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const profile = await mkdtemp(path.join(os.tmpdir(), 'portfolio-edge-'));
const server = spawn(process.execPath, ['node_modules/next/dist/bin/next', 'start', '-p', '3187'], { windowsHide: true, stdio: 'ignore' });
const browser = spawn(edge, ['--headless', '--disable-gpu', '--no-first-run', '--remote-debugging-port=9387', `--user-data-dir=${profile}`, 'about:blank'], { windowsHide: true, stdio: 'ignore' });
let ws;
async function waitFor(url) {
  for (let i = 0; i < 100; i++) {
    try { const response = await fetch(url); if (response.ok) return response; } catch {}
    await delay(200);
  }
  throw new Error(`Timed out waiting for ${url}`);
}
try {
  await waitFor('http://localhost:3187');
  const tabs = await (await waitFor('http://localhost:9387/json/list')).json();
  ws = new WebSocket(tabs.find(t => t.type === 'page').webSocketDebuggerUrl);
  await new Promise((resolve, reject) => { ws.onopen = resolve; ws.onerror = reject; });
  let id = 0;
  const pending = new Map();
  ws.onmessage = event => {
    const message = JSON.parse(event.data);
    if (pending.has(message.id)) { const { resolve, reject } = pending.get(message.id); pending.delete(message.id); message.error ? reject(message.error) : resolve(message.result); }
  };
  const send = (method, params = {}) => new Promise((resolve, reject) => { const n = ++id; pending.set(n, { resolve, reject }); ws.send(JSON.stringify({ id: n, method, params })); });
  await send('Page.enable');
  for (const width of [360, 375, 768, 1024, 1200, 1440]) {
    await send('Emulation.setDeviceMetricsOverride', { width, height: 900, deviceScaleFactor: 1, mobile: false });
    await send('Page.navigate', { url: 'http://localhost:3187/' });
    await delay(850);
    const result = await send('Runtime.evaluate', { expression: `JSON.stringify({width:innerWidth,scrollWidth:document.documentElement.scrollWidth,h1:document.querySelectorAll('h1').length,images:[...document.images].map(i=>({loaded:i.complete&&i.naturalWidth>0,alt:i.alt})),landmarks:['header','nav','main','footer'].map(s=>[s,!!document.querySelector(s)])})`, returnByValue: true });
    console.log(result.result.value);
    if (width === 1440) {
      await mkdir('.data', { recursive: true });
      const shot = await send('Page.captureScreenshot', { format: 'png' });
      await writeFile('.data/desktop-review.png', Buffer.from(shot.data, 'base64'));
    }
  }
} finally {
  ws?.close(); browser.kill(); server.kill();
}
