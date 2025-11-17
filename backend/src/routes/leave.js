import express from 'express';
import { adminOnly, authMiddleware } from '../middleware/authMiddleware.js';
import { adminGetAllLeaves, adminUpdateStatus, applyleave, cancelLeave, editLeave, getMyLeave, getMyLeaves, getTotalEmployees } from '../controllers/leaveController.js';
const router = express.Router();

router.post('/apply', authMiddleware, applyleave);
router.get('/me', authMiddleware, getMyLeaves);
router.put('/:id', authMiddleware, editLeave);
router.get('/:id', authMiddleware, getMyLeave);
router.delete('/:id', authMiddleware, cancelLeave);

//admin side

router.get('/totalEmployee', authMiddleware, adminOnly, getTotalEmployees);
router.get('/', authMiddleware, adminOnly, adminGetAllLeaves);
router.patch('/:id/status', authMiddleware, adminOnly, adminUpdateStatus);


export default router