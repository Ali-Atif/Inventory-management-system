import express from "express";
import {
  RegisterStaff,
  loginStaff,
  GetMyProfile,
  CreateStaff,
  GetAllStaff,
  GetStaffById,
  UpdateStaff,
  DeleteStaff,
} from "../Controllers/StaffController.js";
import { verifyToken } from "../Middleware/authentication.js";
import { IsAdmin } from "../Middleware/IsAdmin.js";



const router = express.Router();  


router.post("/register", RegisterStaff);
router.post("/login", loginStaff);
router.get("/myprofile", verifyToken, GetMyProfile);
router.post('/create', verifyToken, IsAdmin, CreateStaff);
router.get('/', verifyToken, IsAdmin, GetAllStaff);
router.get('/:id', verifyToken, IsAdmin, GetStaffById); 
router.put('/:id', verifyToken, IsAdmin, UpdateStaff);                 
router.delete('/:id', verifyToken, IsAdmin, DeleteStaff);

router.get('/protected-route', verifyToken, (req, res) => {
  res.json({ message: 'This is a protected route', user: req.user });
});

export default router;
