import express from 'express';
import { registerNewAttendance, fetchAllAttendance  } from '../controllers/attendanceController.js';

const router = express.Router();

// POST /api/attendance/register
router.post('/register', registerNewAttendance);
router.get('/', fetchAllAttendance);

export default router;
