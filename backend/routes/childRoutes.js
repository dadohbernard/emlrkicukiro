import express from 'express';
import { registerNewChild, deleteChildById, updateChildById, fetchAllChildren, fetchChildrenByCId, fetchChildrenByNId } from '../controllers/childController.js';

const router = express.Router();

router.post('/register', registerNewChild);

router.get('/id/:id', fetchChildrenByCId);
router.delete('/:id', deleteChildById);

router.get('/nid/:nid', fetchChildrenByNId);

router.put('/:id', updateChildById);
router.get('/', fetchAllChildren);

export default router;
