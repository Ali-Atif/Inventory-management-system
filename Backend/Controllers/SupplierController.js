import { Supplier, Product } from "../Models/index.js";
import { supplierValidateSchema } from "../Validations/SupplierValidation.js";
import sequelize from "../db/sequelize.js";
import { Op } from "sequelize";

//Create supplier
export const NewSupplier= async(req,res)=>{
    const {error}=supplierValidateSchema.validate(req.body);
    if(error){
        return res.status(400).json({message:error.details[0].message});
    }
    try{
        const newSupplier = await Supplier.create(req.body);
        res.status(201).json({message:"Supplier created successfully", data: newSupplier});
}catch(err){
        console.error("Error creating supplier:", err); 
        res.status(500).json({ message: "Internal server error" });
}
}
// GET all suppliers with products
export const getAllSuppliers = async (req, res) => {
    try {
        let { page = 1, limit = 25 } = req.query;
        page = parseInt(page);
        limit = parseInt(limit);
        const offset = (page - 1) * limit;

        const { count, rows } = await Supplier.findAndCountAll({
            offset,
            limit,
            include: [
                {
                    model: Product,
                    attributes: ['id', 'name', 'quantity', 'buy_price', 'sell_price']// include only necessary product fields
                }
            ]
        });

        res.status(200).json({
            totalItem: count,
            totalPages: Math.ceil(count / limit),
            currentPage: page,
            data: rows,
        });
    } catch (err) {
        console.error("Error getting suppliers:", err);
        res.status(500).json({ message: "Internal server error" });
    }
};

// GET supplier by ID with products
export const getSupplierById = async (req, res) => {
    const { id } = req.params;
    try {
        const supplier = await Supplier.findByPk(id, {
            include: [
                {
                    model: Product,
                    attributes: ['id', 'name', 'quantity', 'buy_price', 'sell_price']

                }
            ]
        });

        if (!supplier) return res.status(404).json({ message: "Supplier not found" });

        res.status(200).json({ message: "Supplier found", data: supplier });
    } catch (err) {
        console.error("Error fetching supplier:", err);
        res.status(500).json({ message: "Internal server error" });
    }
};


//Update supplier by id
export const updateSupplier = async(req,res)=>{
    const{error}= supplierValidateSchema.validate(req.body);
    if(error) return res.status(400).json({message: error.details[0].message});
    const {id}= req.params;
    try{
        const [updated] = await Supplier.update(req.body, { where: { id } });
        if(updated === 0){  
             return res.status(404).json({ message: "Supplier not found" });
        }
        const updatedSupplier = await Supplier.findByPk(id);
        res.status(200).json({message: "Supplier updated successfully", data: updatedSupplier});
    }
    catch(err){
        console.error("Error updating supplier:", err);
        res.status(500).json({ message: "Internal server error" });
    }
}

//delete supplier by id
export const deleteSupplier = async(req,res)=>{
    const {id} = req.params;
    try{
        const deleted = await Supplier.destroy({ where: { id } });
        if(deleted === 0){
            return res.status(404).json({ message: "Supplier not found" });
        }
        res.status(200).json({ message: "Supplier deleted successfully" });
    } catch (err) {
        console.error("Error deleting supplier:", err);
        res.status(500).json({ message: "Internal server error" });
    }
}

// SEARCH suppliers by name with their products
export const searchSupplier = async (req, res) => {
    const { q } = req.query;

    if (!q) {
        return res.status(400).json({ message: "Search query is required (use ?q=...)" });
    }

    try {
        const suppliers = await Supplier.findAll({
            where: {
                name: {
                    [Op.like]: `%${q}%`
                }
            },
            include: [
                {
                    model: Product,
                   attributes: ['id', 'name', 'quantity', 'buy_price', 'sell_price']
                }
            ]
        });

        if (suppliers.length === 0) {
            return res.status(404).json({ message: "No matching suppliers found" });
        }

        res.status(200).json({ message: "Suppliers found", data: suppliers });
    } catch (err) {
        console.error("Error searching supplier:", err);
        res.status(500).json({ message: "Internal server error" });
    }
};
