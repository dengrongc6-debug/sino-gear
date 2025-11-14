// 极简静态文件服务器 (ES模块版本)
import http from 'http';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const port = 3050;
const rootDir = __dirname;

// MIME类型映射
const mimeTypes = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'application/javascript',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.jsx': 'text/javascript',
  '.ts': 'text/typescript',
  '.tsx': 'text/tsx'
};

// 创建HTTP服务器
const server = http.createServer(async (req, res) => {
  console.log(`请求: ${req.url}`);
  
  try {
    // 处理根路径，返回index.html
    let filePath = path.join(rootDir, req.url === '/' ? 'index.html' : req.url);
    
    // 获取文件扩展名
    const extname = path.extname(filePath);
    const contentType = mimeTypes[extname] || 'application/octet-stream';
    
    // 读取文件
    const content = await fs.readFile(filePath);
    
    // 成功读取文件
    res.writeHead(200, { 'Content-Type': contentType });
    res.end(content);
  } catch (error) {
    if (error.code === 'ENOENT') {
      // 文件不存在时返回404
      res.writeHead(404, { 'Content-Type': 'text/html' });
      res.end('<h1>404 Not Found</h1>');
    } else {
      // 其他错误返回500
      console.error('服务器错误:', error);
      res.writeHead(500);
      res.end(`Server Error: ${error.message}`);
    }
  }
});

// 添加错误处理确保服务器持续运行
server.on('error', (error) => {
  console.error('服务器错误:', error);
});

// 添加客户端断开连接处理
server.on('clientError', (error, socket) => {
  console.error('客户端错误:', error);
  socket.end('HTTP/1.1 400 Bad Request\r\n\r\n');
});

server.listen(port, () => {
  console.log(`服务器运行在 http://localhost:${port}`);
  console.log('服务器正在持续运行中...');
  console.log('按 Ctrl+C 停止服务器');
});
