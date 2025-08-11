import  Staff  from "../Models/Staff.js";
import { StaffValidateSchema } from "../Validations/StaffValidations.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import sequelize from "../db/sequelize.js";
// REGISTER STAFF
export const RegisterStaff = async (req, res) => {
  const { error } = StaffValidateSchema.validate(req.body);
  if (error) {
    return res.status(400).json({ message: error.details[0].message });
  }

  try {
    const existingStaff = await Staff.findOne({ where: { email: req.body.email } });
    if (existingStaff) {
      return res.status(400).json({ message: "Staff with this email already exists" });
    }

    const newStaff = await Staff.create( req.body);
    res.status(201).json({ message: "Staff registered successfully", data: newStaff });
  } catch (err) {
    console.error("Error registering staff:", err);
    res.status(500).json({ message: "Internal server error" });
  }
};

//login staff

export const loginStaff = async (req, res) => {
  const { email, password } = req.body;
  try {
    const staff = await Staff.findOne({ where: { email } });
    if (!staff) {
      return res.status(404).json({ message: "Staff not found" });
    }
    const isMatch = await validatePassword(password,staff.password);
    console.log(isMatch);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid password" });
    }
    const token = jwt.sign(
      { id: staff.id, email: staff.email, role: staff.role },
      process.env.JWT_SECRET || "yourSecretKey",
      { expiresIn: "7d" }
    );
    
    res.status(200).json({ message: "Login successful", token,  id: staff.id});
  } catch (err) {
    console.error("Error logging in:", err);
    res.status(500).json({ message: "Internal server error" });
  }
};

 export const validatePassword = async(plainPassword,hashPassword)=> {
  return await bcrypt.compare(plainPassword, hashPassword);
}

//create staff(admin use)
export const CreateStaff = async (req, res) => {
  const { error } = StaffValidateSchema.validate(req.body);
  if (error) {
    return res.status(404).json({ message: error.details[0].message });
  }
  try {
      const hashedPassword = await bcrypt.hash(req.body.password, 10);
    const newStaff = await Staff.create({ ...req.body, password: hashedPassword });
    res.status(201).json(newStaff);
  } catch (err) {
    console.error("Error creating staff:", err);
    res.status(500).json({ message: "Internal server error" ,error: err.message  });
  }
};

//get all staff

export const GetAllStaff = async (req, res) => {
  try {
    let { page = 1, limit = 25 } = req.query;
    page = parseInt(page);
    limit = parseInt(limit);
    const offset = (page - 1) * limit;
    const { count, rows } = await Staff.findAndCountAll({ limit, offset });
    res.status(200).json({
      totalItem: count,
      totalPages: Math.ceil(count / limit),
      currentPage: page,
      data: rows,
    });
  } catch (err) {
    console.error("Error getting staff:", err);
    res.status(500).json({ message: "Internal server error" });
  }
};
//get staff by id
export const GetStaffById = async (req, res) => {
  const { id } = req.params;
  try {
    const staff = await Staff.findByPk(id);
    if (!staff) return res.status(404).json({ message: "Staff not found" });
    res.status(200).json(staff);
  } catch (err) {
    console.error("Error fetching staff:", err);
    res.status(500).json({ message: "Internal server error" });
  }
};

//update staff by id
export const UpdateStaff = async (req, res) => {
  const { error } = StaffValidateSchema.validate(req.body);
  if (error) {
    return res.status(404).json({ message: error.details[0].message });
  }
  try {
    const { id } = req.params;
    let updatedData = { ...req.body };
    if (updatedData.password) {
      updatedData.password = await bcrypt.hash(updatedData.password, 10);
    }

    const [updated] = await Staff.update(updatedData, { where: { id } });
    if (updated === 0) {
      return res.status(404).json({ message: "Staff not found" });
    }
    const updatedStaff = await Staff.findByPk(id);
    return res.status(201).json(updatedStaff);
  } catch (err) {
    console.error("Error updating staff:", err);
    res.status(500).json({ message: "Internal server error" });
  }
};
//deleted staff by id
export const DeleteStaff = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Staff.destroy({ where: { id } });
    if (deleted === 0) {
      return res.status(404).json({ message: "staff not found" });
    }
    res.status(200).json({ message: "staff delete successfully" });
  } catch (err) {
    console.error("Error deleting staff:", err);
    res.status(500).json({ message: "Internal server error" });
  }
};
// apni profile 
export const GetMyProfile = async (req, res) => {
  try {
    const staffId = req.user.id; // Assuming the user ID is stored in req.user
     console.log("Staff ID from token:", staffId);
    const staff = await Staff.findByPk(staffId,{
      attributes: { exclude: ['password'] } // Exclude password from the response
    });
    if (!staff) {
      return res.status(404).json({ message: "Staff not found" });
    }
    res.status(200).json({ message: "Profile found", data: staff });
  } catch (err) {
    console.error("Error fetching staff profile:", err);
    res.status(500).json({ message: "Internal server error" });
  }
};