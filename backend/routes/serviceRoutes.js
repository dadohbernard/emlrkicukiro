import express from 'express';
import { registerNewService, fetchAllServices  } from '../controllers/serviceController.js';

const router = express.Router();

// POST /api/services/register
router.post('/register', registerNewService);
router.get('/', fetchAllServices);

export default router;
