import express from 'express';
import { 
  getSales, 
  getFilterOptions 
} from '../controllers/salesController.js';

const router = express.Router();

// GET /api/sales - Get paginated, filtered, sorted sales data
router.get('/', getSales);

// GET /api/sales/filters - Get available filter options
router.get('/filters', getFilterOptions);

export default router;

