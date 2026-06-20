import express from 'express';
import { registerNewChristian, fetchAllChristians, fetchChristianById, updateChristian  } from '../controllers/christianController.js';

const router = express.Router();

// POST /api/christian/register
router.post('/register', registerNewChristian);
router.get('/', fetchAllChristians);
router.get('/:id', fetchChristianById);
router.put('/update/:id', updateChristian);
export default router;
