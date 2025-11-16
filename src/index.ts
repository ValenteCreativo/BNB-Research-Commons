import express, { Express, Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

// Routes
import ipRouter from './routes/ip';
import grantsRouter from './routes/grants';
import treasuryRouter from './routes/treasury';
import milestonesRouter from './routes/milestones';

dotenv.config();

const app: Express = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Health check
app.get('/health', (req: Request, res: Response) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    service: 'BNB Research Commons API'
  });
});

// API routes
app.use('/api', ipRouter);
app.use('/api', grantsRouter);
app.use('/api', treasuryRouter);
app.use('/api', milestonesRouter);

// 404 handler
app.use((req: Request, res: Response) => {
  res.status(404).json({
    error: 'Not found',
    path: req.path
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`
╔═══════════════════════════════════════════╗
║   BNB Research Commons API                ║
║   Autonomous Research Funding System      ║
╚═══════════════════════════════════════════╝

🚀 Server running on port ${PORT}
🌐 Environment: ${process.env.NODE_ENV || 'development'}
📍 Health check: http://localhost:${PORT}/health

Available endpoints:
  POST /api/register-ip
  POST /api/verify-ip
  GET  /api/ip/:hash

  POST /api/contribute
  GET  /api/treasury

  POST /api/apply-grant
  GET  /api/grant/:id
  GET  /api/grants
  POST /api/fund-grant/:id

  POST /api/verify-milestone
  POST /api/release-milestone
  POST /api/finalize-deliverable
  GET  /api/grant/:id/milestones
  `);
});

export default app;
