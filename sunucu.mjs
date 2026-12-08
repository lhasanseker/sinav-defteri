import { createServer } from 'node:http';
import { once } from 'node:events';
import { readFile, stat } from 'node:fs/promises';
import { resolve, relative, sep, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawn } from 'node:child_process';

const root = fileURLToPath(new URL('./app/', import.meta.url));
const args = process.argv.slice(2);
const portArg = args.find(arg => arg.startsWith('--port='));
const hostArg = args.find(arg => arg.startsWith('--host='));
const rawPort = portArg?.slice(7) ?? (process.env.PORT?.trim() || undefined);
const explicitPort = rawPort !== undefined;
const port = Number(rawPort ?? 4173);
const address = (hostArg?.slice(7) ?? process.env.HOST ?? '127.0.0.1').trim() || '127.0.0.1';
const probeHost = address === '0.0.0.0' || address === '::' ? '127.0.0.1' : address;
const localUrl = value => `http://${probeHost}:${value}`;
const tunnel = args.includes('--tunnel');
const open = args.includes('--open');

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  console.error('Geçerli bir port yaz. Örnek: --port=4174');
  process.exit(1);
}

const types = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8', '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8', '.png': 'image/png',
};

const server = createServer(async (req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { Allow: 'GET, HEAD' }).end();
    return;
  }
  try {
    const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    const file = resolve(root, '.' + (pathname === '/' ? '/index.html' : pathname));
    const fromRoot = relative(root, file);
    const type = types[extname(file)];
    if (!fromRoot || fromRoot === '..' || fromRoot.startsWith('..' + sep) || !type || !(await stat(file)).isFile()) {
      res.writeHead(404).end();
      return;
    }
    const payload = await readFile(file);
    res.writeHead(200, {
      'Content-Type': type, 'Content-Length': payload.length, 'Cache-Control': 'no-cache',
      'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'no-referrer',
    });
    res.end(req.method === 'HEAD' ? undefined : payload);
  } catch (error) {
    const status = error instanceof URIError ? 400 : ['ENOENT', 'ENOTDIR'].includes(error.code) ? 404 : 500;
    res.writeHead(status).end();
  }
});

async function isStudyApp(url) {
  try {
    const entry = await readFile(resolve(root, 'index.html'));
    const response = await fetch(url, { redirect: 'error', signal: AbortSignal.timeout(1500) });
    if (!response.ok || response.headers.get('content-length') !== String(entry.length)) {
      await response.body?.cancel();
      return false;
    }
    return entry.equals(Buffer.from(await response.arrayBuffer()));
  } catch {
    return false;
  }
}

async function getOrigin() {
  for (const candidate of explicitPort ? [port] : [port, port + 1, 0]) {
    const listening = once(server, 'listening');
    server.listen(candidate, address);
    try {
      await listening;
      const boundPort = server.address().port;
      return { url: localUrl(boundPort), port: boundPort, reused: false };
    } catch (error) {
      if (error.code !== 'EADDRINUSE') throw error;
      const url = localUrl(candidate);
      if (await isStudyApp(url)) return { url, port: candidate, reused: true };
    }
  }
  throw new Error(`Port ${port} başka bir uygulamada. Farklı bir port seçebilirsin.`);
}

let origin;
try {
  origin = await getOrigin();
} catch (error) {
  console.error(error.message);
  process.exit(1);
}

const { url, port: boundPort, reused } = origin;
if (address !== '127.0.0.1') {
  console.log(`\nSınav Defteri (sunucu): http://${address}:${boundPort}`);
}
console.log(`\nSınav Defteri (bilgisayar): ${url}\n`);
if (reused) console.log('Açık olan Sınav Defteri kullanılıyor.\n');
if (open && process.platform === 'win32') {
  const browser = spawn('rundll32.exe', ['url.dll,FileProtocolHandler', url], { stdio: 'ignore', windowsHide: true });
  browser.on('error', () => {});
  browser.unref();
}

let helper;
if (tunnel) {
  console.log('Telefon bağlantısı oluşturuluyor…\n');
  const windowsDefault = 'C:\\Program Files (x86)\\cloudflared\\cloudflared.exe';
  const launch = executable => {
    helper = spawn(executable, ['tunnel', '--url', url, '--protocol', 'http2'], { windowsHide: true, stdio: ['ignore', 'pipe', 'pipe'] });
    let output = '';
    let shared;
    const capture = chunk => {
      const msg = chunk.toString();
      output = (output + msg).slice(-8192);
      const match = output.match(/\|\s*(https:\/\/[a-z0-9-]+\.trycloudflare\.com)\s*\|/i);
      if (match && match[1] !== shared) {
        shared = match[1];
        console.log(`\nTELEFONDA AÇ: ${shared}\nBu pencere açık kaldığı sürece bağlantı çalışır.\n`);
      }
      if (/\bERR\b/.test(msg)) process.stderr.write(msg);
    };
    helper.stdout.on('data', capture);
    helper.stderr.on('data', capture);
    helper.on('error', error => {
      if (error.code === 'ENOENT' && process.platform === 'win32' && executable !== windowsDefault) launch(windowsDefault);
      else {
        console.error('Cloudflared açılamadı. Bilgisayarda yerel adresi kullanabilirsin.');
        if (reused) process.exitCode = 1;
      }
    });
    helper.on('exit', code => {
      if (code) {
        console.error('Telefon tüneli kapandı. Yerel uygulama açık.');
        if (reused) process.exitCode = 1;
      }
    });
  };
  launch('cloudflared');
}

for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => {
    helper?.kill();
    if (server.listening) server.close(() => process.exit(0));
    else process.exit(0);
  });
}
