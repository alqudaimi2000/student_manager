import express from 'express';
import mongoose from 'mongoose';
import studentsRouter from './routers/students.js';
import cors from 'cors';

const app = express();
const port = 3000;
app.use(express.json());
app.use(cors({
    origin: 'http://localhost:5173' 
}));
mongoose.connect('mongodb://localhost:27017/database').then(() => {
  console.log('Connected to MongoDB');
}).catch(err => {
  console.error('Failed to connect to MongoDB', err);
}
);

app.use('/students', studentsRouter);

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
}); 
