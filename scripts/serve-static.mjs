import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';

const root = join(process.cwd(), 'out');
const port = 3000;
const types = {
  '.html': 'text/html',
  '.js': 'application/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
};

createServer(async (request, response) => {
  try {
    const url = new URL(request.url ?? '/', 'http://localhost');
    let pathname = decodeURIComponent(url.pathname);
    if (pathname.startsWith('/engr-jopeltaneco-sde-devops/')) {
      pathname = pathname.slice('/engr-jopeltaneco-sde-devops'.length);
    }
    if (pathname === '/') pathname = '/index.html';
    const filePath = normalize(join(root, pathname));
    if (!filePath.startsWith(root)) throw new Error('Invalid path');
    let resolved = filePath;
    try {
      if ((await stat(resolved)).isDirectory()) {
        const directoryIndex = join(resolved, 'index.html');
        try {
          await stat(directoryIndex);
          resolved = directoryIndex;
        } catch {
          resolved = `${filePath}.html`;
          await stat(resolved);
        }
      }
    } catch {
      try {
        resolved = `${filePath}.html`;
        await stat(resolved);
      } catch {
        resolved = join(root, '404.html');
      }
    }
    const content = await readFile(resolved);
    response.writeHead(200, { 'Content-Type': types[extname(resolved)] ?? 'application/octet-stream' });
    response.end(content);
  } catch {
    response.writeHead(404, { 'Content-Type': 'text/plain' });
    response.end('Not found');
  }
}).listen(port, '127.0.0.1');
