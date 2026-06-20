import express from 'express';
import { registerEvangelical, fetchAllEvangelicalTeams  } from '../controllers/evangelicalController.js';

const router = express.Router();

// POST /api/evangelical/register
router.post('/register', registerEvangelical);
router.get('/', fetchAllEvangelicalTeams);

export default router;
