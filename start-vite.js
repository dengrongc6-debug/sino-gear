import { createServer } from 'vite';

// 创建并启动Vite开发服务器
createServer({
  server: {
    port: 3000,
    host: true,
    strictPort: true
  }
})
  .then(server => {
    server.listen(3000)
      .then(() => {
        console.log('Vite开发服务器已成功启动');
        console.log('  - 本地地址: http://localhost:3000');
        console.log('  - 服务器将持续运行，请按 Ctrl+C 停止');
      })
      .catch(err => {
        console.error('服务器监听失败:', err);
      });
    
    // 捕获服务器错误
    server.httpServer.on('error', (err) => {
      console.error('服务器运行错误:', err);
    });
    
    // 防止进程意外退出
    process.on('SIGINT', () => {
      console.log('正在关闭服务器...');
      server.close();
      process.exit(0);
    });
  })
  .catch(err => {
    console.error('启动Vite服务器失败:', err);
    process.exit(1);
  });