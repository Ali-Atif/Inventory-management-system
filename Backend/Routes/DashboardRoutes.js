import express from 'express';
import {getDashboardData} from '../Controllers/DashboardController.js';
import { getDashboardDataByFilter } from '../Controllers/DashboardController.js';
import {IsAdmin} from '../Middleware/IsAdmin.js';
import { verifyToken } from '../Middleware/authentication.js';
const router = express.Router();
router.get('/', verifyToken, IsAdmin, getDashboardData);
router.get('/filter', verifyToken, IsAdmin, getDashboardDataByFilter);
export default router;
