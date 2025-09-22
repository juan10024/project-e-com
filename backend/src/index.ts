//This is the main entry point for the backend app

import express, { Express, Request, Response } from 'express';
import cors from 'cors';
import { healthRouter } from './routes/health.route';

// Server Initialization
const app: Express = express();

const PORT = 4000;

app.use(cors());
app.use(express.json());

app.get('/', (req: Request, res: Response) => {
  res.send('Welcome to Sharid Electronics Ecommerce API!');
});

app.use('/api/health', healthRouter);

app.listen(PORT, () => {
  console.log(`[server]: Server is running at http://localhost:${PORT}`);
});
