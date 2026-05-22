import http from 'http';
import app from './app';
import { connectDB } from './config/db';
import { env } from './config/env';
import { initializeSocket } from './socket';

const startServer = async (): Promise<void> => {
  try {
    await connectDB();

    const httpServer = http.createServer(app);
    const io = initializeSocket(httpServer);

    // Make io accessible in controllers via req.app.get('io')
    app.set('io', io);

    httpServer.listen(env.PORT, () => {
      console.log(`
🚀 MessMate Server running!
📡 Port: ${env.PORT}
🌍 Environment: ${env.NODE_ENV}
🔗 API: http://localhost:${env.PORT}/api
❤️  Health: http://localhost:${env.PORT}/api/health
      `);
    });
  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
};

startServer();
