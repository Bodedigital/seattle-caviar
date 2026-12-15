import { createServer } from 'node:http';
import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { extname, resolve, sep } from 'node:path';

const root = fileURLToPath(new URL('../dist', import.meta.url));
const mime = {'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.woff2':'font/woff2','.txt':'text/plain; charset=utf-8'};
const flags = process.argv.slice(2);
const flag = (...names) => { const i = flags.findIndex(x => names.includes(x)); return i < 0 ? undefined : flags[i+1]; };
const port = Number(process.env.PORT || flag('--port','-p') || 3000);
const host = flag('--host','--hostname','-H') || '0.0.0.0';

createServer(async (req, res) => {
  if (!['GET','HEAD'].includes(req.method)) { res.writeHead(405,{Allow:'GET, HEAD'}).end(); return; }
  try {
    const pathname = decodeURIComponent(new URL(req.url,'http://localhost').pathname);
    let path = resolve(root, '.' + pathname);
    if (path !== root && !path.startsWith(root + sep)) { res.writeHead(404).end(); return; }
    if ((await stat(path)).isDirectory()) path = resolve(path,'index.html');
    const metadata = await stat(path);
    if (!metadata.isFile()) { res.writeHead(404).end(); return; }
    res.writeHead(200, {'Content-Type':mime[extname(path)] || 'application/octet-stream','Content-Length':metadata.size});
    if (req.method === 'HEAD') res.end(); else createReadStream(path).on('error',() => res.destroy()).pipe(res);
  } catch { res.writeHead(404).end('Not found'); }
}).listen(port,host,() => console.log('Seattle Caviar study listening on port ' + port));
