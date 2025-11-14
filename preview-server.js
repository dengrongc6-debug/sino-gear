import http from 'http';
import fs from 'fs';
import path from 'path';

const PORT = 3001;
const distDir = path.join(process.cwd(), 'dist');

// MIME类型映射
const mimeTypes = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml'
};

// 创建服务器
const server = http.createServer((req, res) => {
  // 确定文件路径
  let filePath = path.join(distDir, req.url === '/' ? 'index.html' : req.url);
  
  // 获取文件扩展名
  const extname = String(path.extname(filePath)).toLowerCase();
  
  // 设置内容类型
  const contentType = mimeTypes[extname] || 'application/octet-stream';
  
  // 读取并返回文件
  fs.readFile(filePath, (error, content) => {
    if (error) {
      if (error.code === 'ENOENT') {
        // 文件不存在时返回index.html
        fs.readFile(path.join(distDir, 'index.html'), (error, content) => {
          res.writeHead(200, { 'Content-Type': 'text/html' });
          res.end(content, 'utf-8');
        });
      } else {
        // 其他错误返回500
        res.writeHead(500);
        res.end('Error: ' + error.code);
      }
    } else {
      // 成功返回文件
      res.writeHead(200, { 'Content-Type': contentType });
      res.end(content, 'utf-8');
    }
  });
});

// 启动服务器
server.listen(PORT, () => {
  console.log('Preview server running at http://localhost:' + PORT);
});