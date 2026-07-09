import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import uploadRoutes from './routes/upload.routes';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Routes
app.use('/api', uploadRoutes);

app.get('/health', (req, res) => {
  res.send('Server is running healthy.');
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
