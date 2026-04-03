import express, { Request, Response } from 'express';
import userRouter from './routes/userRoutes'

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use("/api/v1", userRouter)

app.get('/', (req: Request, res: Response) => {
  res.send('Backend is live!');
});

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});