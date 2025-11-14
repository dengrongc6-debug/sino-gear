import http from 'http';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

// 获取当前文件目录
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const port = 3020;

// MIME类型映射
const mimeTypes = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.ts': 'text/javascript',
  '.tsx': 'text/javascript',
  '.jsx': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml'
};

// 创建服务器
const server = http.createServer(async (req, res) => {
  try {
    // 确定要服务的文件路径
    let filePath = req.url === '/' ? 'index.html' : req.url;
    const fullPath = path.join(__dirname, filePath);
    
    // 获取文件扩展名
    const extname = path.extname(filePath);
    // 设置内容类型
    const contentType = mimeTypes[extname] || 'text/html';
    
    // 读取文件并发送响应
    const content = await fs.readFile(fullPath);
    res.writeHead(200, { 'Content-Type': contentType });
    res.end(content);
  } catch (error) {
    if (error.code === 'ENOENT') {
      // 文件不存在，尝试返回index.html
      try {
        const indexContent = await fs.readFile(path.join(__dirname, 'index.html'));
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(indexContent);
      } catch (err) {
        res.writeHead(500);
        res.end('Server Error: ' + err.code);
      }
    } else {
      // 服务器错误
      res.writeHead(500);
      res.end('Server Error: ' + error.code);
    }
  }
});

// 启动服务器
server.listen(port, () => {
  console.log(`服务器运行在 http://localhost:${port}`);
});

