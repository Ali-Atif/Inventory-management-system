import express from 'express';
import  {globalSearch} from '../Controllers/GlobalSearchController.js';

const router = express.Router();

router.get('/', globalSearch); // GET /api/search?q=ali

export default router;