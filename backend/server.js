import express from 'express';
import authRoutes from './routes/authRoutes.js';
import evangelicalRoutes from './routes/evangelicalRoutes.js';
import christianRoutes from './routes/christianRoutes.js';
import serviceRoutes from './routes/serviceRoutes.js';
import offeringRoutes from './routes/offeringRoutes.js';
import attendanceRoutes from './routes/attendanceRoutes.js';
import childRoutes from './routes/childRoutes.js';
import announcementRoutes from './routes/announcementRoutes.js';
import dotenv from 'dotenv';
import cors from 'cors';

dotenv.config();
const PORT = process.env.PORT || 5000;
const app = express();

// Middleware
app.use(express.json());
app.use(cors()); // Enable CORS for all routes

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/evangelical', evangelicalRoutes);
app.use('/api/christian', christianRoutes);
app.use('/api/services', serviceRoutes);
app.use('/api/offerings', offeringRoutes);
app.use('/api/attendance', attendanceRoutes);
app.use('/api/child', childRoutes);
app.use('/api/announcement', announcementRoutes);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
