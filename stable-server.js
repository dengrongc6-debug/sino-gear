import http from 'http';
import fs from 'fs';
import path from 'path';

// 服务器配置
const PORT = 3060;
const ROOT_DIR = process.cwd();

// MIME类型映射
const mimeTypes = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain',
  '.ts': 'application/typescript',
  '.tsx': 'text/tsx'
};

console.log('准备启动静态文件服务器...');
console.log(`根目录: ${ROOT_DIR}`);

// 创建HTTP服务器
const server = http.createServer((req, res) => {
  try {
    console.log(`收到请求: ${req.method} ${req.url}`);
    
    // 设置CORS头
    res.setHeader('Access-Control-Allow-Origin', '*');
    
    // 处理根路径，提供index.html
    let filePath = ROOT_DIR + (req.url === '/' ? '/index.html' : req.url);
    
    // 规范化路径，防止路径遍历攻击
    filePath = path.normalize(filePath);
    
    // 检查路径是否在根目录内
    if (!filePath.startsWith(ROOT_DIR)) {
      res.writeHead(403);
      res.end('禁止访问');
      return;
    }
    
    // 检查文件是否存在
    fs.stat(filePath, (err, stats) => {
      if (err) {
        console.error(`文件不存在: ${filePath}`);
        res.writeHead(404);
        res.end('文件未找到');
        return;
      }
      
      // 如果是目录，尝试提供index.html
      if (stats.isDirectory()) {
        filePath = path.join(filePath, 'index.html');
        fs.stat(filePath, (err, stats) => {
          if (err || !stats.isFile()) {
            res.writeHead(403);
            res.end('禁止访问目录');
            return;
          }
          sendFile(filePath, res);
        });
        return;
      }
      
      // 发送文件
      sendFile(filePath, res);
    });
  } catch (error) {
    console.error(`请求处理错误: ${error.message}`);
    res.writeHead(500);
    res.end('服务器内部错误');
  }
});

// 发送文件的辅助函数
function sendFile(filePath, res) {
  const ext = path.extname(filePath);
  const contentType = mimeTypes[ext] || 'application/octet-stream';
  
  const stream = fs.createReadStream(filePath);
  
  stream.on('error', (err) => {
    console.error(`文件读取错误: ${err.message}`);
    res.writeHead(500);
    res.end('服务器内部错误');
  });
  
  res.writeHead(200, { 'Content-Type': contentType });
  stream.pipe(res);
}

// 错误处理
server.on('error', (error) => {
  console.error(`服务器错误: ${error.message}`);
  // 服务器不会因为错误而退出
});

server.on('clientError', (error, socket) => {
  console.error(`客户端错误: ${error.message}`);
  try {
    socket.end('HTTP/1.1 400 Bad Request\r\n\r\n');
  } catch (e) {
    // 忽略套接字错误
  }
});

// 启动服务器
server.listen(PORT, '0.0.0.0', () => {
  console.log(`静态文件服务器已启动在端口 ${PORT}`);
  console.log(`请访问 http://localhost:${PORT}`);
  console.log('服务器将持续运行，按 Ctrl+C 停止');
});

// 防止进程意外退出
process.on('SIGINT', () => {
  console.log('\n正在关闭服务器...');
  server.close(() => {
    console.log('服务器已成功关闭');
    process.exit(0);
  });
});

process.on('uncaughtException', (error) => {
  console.error(`未捕获的异常: ${error.message}`);
  console.error(error.stack);
  // 不退出进程，让服务器继续运行
});

process.on('unhandledRejection', (reason) => {
  console.error(`未处理的Promise拒绝: ${reason}`);
});