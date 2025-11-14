import http from 'http';
import fs from 'fs';
import path from 'path';

// 服务器配置
const PORT = 3050;
const __filename = new URL(import.meta.url).pathname;
const __dirname = path.dirname(__filename);
const PUBLIC_DIR = path.join(__dirname, 'public');
const ROOT_DIR = __dirname;

// 内容类型映射
const contentType = {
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
  '.tsx': 'text/tsx',
  '.wasm': 'application/wasm'
};

// 创建HTTP服务器
const server = http.createServer((req, res) => {
  try {
    console.log(`收到请求: ${req.method} ${req.url}`);
    
    // 设置CORS头
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', '*');
    
    // 处理预检请求
    if (req.method === 'OPTIONS') {
      res.writeHead(204);
      res.end();
      return;
    }
    
    // 处理根路径，先尝试index.html，不存在再尝试test-product-detail.html
    if (req.url === '/' || req.url === '/index.html' || req.url.startsWith('/?')) {
      const indexPath = path.join(ROOT_DIR, 'index.html');
      fs.exists(indexPath, (indexExists) => {
        const filePath = indexExists ? indexPath : path.join(ROOT_DIR, 'test-product-detail.html');
        
        fs.readFile(filePath, (err, content) => {
          if (err) {
            console.error(`文件读取错误: ${err.message}`);
            res.writeHead(500);
            res.end(`服务器错误: ${err.code}`);
            return;
          }
          
          res.writeHead(200, { 'Content-Type': 'text/html' });
          res.end(content, 'utf-8');
        });
      });
      return;
    }
    
    // 处理其他文件请求
    let filePath;
    if (req.url.startsWith('/public/')) {
      // 处理public目录下的文件
      filePath = path.join(__dirname, req.url);
    } else {
      // 处理根目录下的文件
      filePath = path.join(ROOT_DIR, req.url);
    }
    
    // 安全检查：确保路径在rootDir内
    if (!filePath.startsWith(ROOT_DIR)) {
      res.writeHead(403);
      res.end('禁止访问');
      return;
    }
    
    // 检查文件是否存在
    fs.exists(filePath, (exists) => {
      if (!exists) {
        res.writeHead(404);
        res.end('文件未找到');
        return;
      }
      
      // 检查是否是目录
      fs.stat(filePath, (err, stats) => {
        if (err) {
          console.error(`文件状态检查错误: ${err.message}`);
          res.writeHead(500);
          res.end(`服务器错误: ${err.code}`);
          return;
        }
        
        if (stats.isDirectory()) {
          res.writeHead(403);
          res.end('禁止访问目录');
          return;
        }
        
        // 读取文件内容
        fs.readFile(filePath, (err, content) => {
          if (err) {
            console.error(`文件读取错误: ${err.message}`);
            res.writeHead(500);
            res.end(`服务器错误: ${err.code}`);
            return;
          }
          
          // 设置响应头
          const extname = path.extname(filePath);
          const contentTypeHeader = contentType[extname] || 'application/octet-stream';
          
          res.writeHead(200, { 
            'Content-Type': contentTypeHeader,
            'Access-Control-Allow-Origin': '*' // 允许跨域访问
          });
          
          res.end(content);
        });
      });
    });
  } catch (error) {
    console.error(`请求处理错误: ${error.message}`);
    res.writeHead(500);
    res.end('服务器内部错误');
  }
});

// 添加客户端错误处理
server.on('clientError', (error, socket) => {
  console.error(`客户端错误: ${error.message}`);
  try {
    socket.end('HTTP/1.1 400 Bad Request\r\n\r\n');
  } catch (e) {
    // 忽略套接字错误
  }
});

// 处理服务器错误
server.on('error', (error) => {
  console.error(`服务器错误: ${error.message}`);
  // 不再抛出错误，让服务器继续运行
});

// 启动服务器
server.listen(PORT, '0.0.0.0', () => {
  console.log(`预览服务器已启动，正在监听端口 ${PORT}`);
  console.log(`请访问 http://localhost:${PORT} 查看网站`);
  console.log(`根目录: ${ROOT_DIR}`);
});

// 处理进程信号，确保优雅退出
process.on('SIGINT', () => {
  console.log('\n正在关闭服务器...');
  server.close(() => {
    console.log('服务器已成功关闭');
    process.exit(0);
  });
});

// 捕获未处理的异常
process.on('uncaughtException', (error) => {
  console.error(`未捕获的异常: ${error.message}`);
  console.error(error.stack);
  // 不退出进程，让服务器继续运行
});

// 捕获未处理的Promise拒绝
process.on('unhandledRejection', (reason, promise) => {
  console.error(`未处理的Promise拒绝: ${reason}`);
});

console.log('服务器正在持续运行中...');
console.log('按 Ctrl+C 停止服务器');