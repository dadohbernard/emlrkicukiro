import express from 'express';
import { registerNewOffering, fetchAllOfferings  } from '../controllers/offeringController.js';

const router = express.Router();

// POST /api/offerings/register
router.post('/register', registerNewOffering);
router.get('/', fetchAllOfferings);

export default router;
