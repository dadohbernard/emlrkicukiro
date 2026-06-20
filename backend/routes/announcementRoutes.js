import express from 'express';
import { sendNewAnnouncement, fetchAllAnnouncements  } from '../controllers/announcementController.js';

const router = express.Router();

// POST /api/offerings/register
router.post('/send', sendNewAnnouncement);
router.get('/', fetchAllAnnouncements);

export default router;
