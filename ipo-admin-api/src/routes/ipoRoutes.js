import express from 'express';
import {
  createIPO,
  getIPOs,
  getIPOById,
  updateIPO,
  deleteIPO,
} from '../controllers/ipoController.js';
import { authenticate } from '../middleware/auth.js';
import { uploadDocument } from '../middleware/upload.js';

const router = express.Router();

// Route to create a new IPO
router.post('/', authenticate, uploadDocument.single('document'), createIPO);

// Route to get all IPOs
router.get('/', authenticate, getIPOs);

// Route to get a specific IPO by ID
router.get('/:id', authenticate, getIPOById);

// Route to update an existing IPO
router.put('/:id', authenticate, uploadDocument.single('document'), updateIPO);

// Route to delete an IPO
router.delete('/:id', authenticate, deleteIPO);

export default router;