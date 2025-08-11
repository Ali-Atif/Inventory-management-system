import { Category } from "../Models/index.js";
import { CategoryValidateSchema } from "../Validations/CategoryValidation.js";
import sequelize from "../db/sequelize.js";
import {Product} from "../Models/index.js";
import { Op } from 'sequelize';


//create category

export const CreateCategory=async(req,res)=>{
    const{error}= CategoryValidateSchema.validate(req.body);
    if(error)return res.status(400).json({message:error.details[0].message})
        try{
      const existing = await Category.findOne({ where: { name: req.body.name } });
if (existing) {
    return res.status(409).json({ message: "Category with this name already exists" });
}
    const NewCategory=await Category.create(req.body);
    res.status(201).json({message:"category create",data:NewCategory});
   }catch{
    console.error("Error creating category:", err);
    res.status(500).json({ message: "Internal server error" });
   }
}
// get all categories with products
export const getAllCategory = async (req, res) => {
  try {
    let { page = 1, limit = 30 } = req.query;
    page = parseInt(page);
    limit = parseInt(limit);
    const offset = (page - 1) * limit;

    const { count, rows } = await Category.findAndCountAll({
      offset,
      limit,
      include: [
        {
          model: Product,
          attributes: ['id', 'name', 'sku', 'barcode', 'quantity'],
        },
      ],
    });

    res.status(200).json({
      totalItems: count,
      totalPages: Math.ceil(count / limit),
      currentPage: page,
      data: rows,
    });
  } catch (err) {
    console.error('Error getting categories with products:', err);
    res.status(500).json({ message: 'Internal server error' });
  }
};
//GET CATEGORY BY ID
export const getCategoryById = async (req, res) => {
  const { id } = req.params;

  try {
    const category = await Category.findOne({
      where: { id }, // find by ID
      include: [
        {
          model: Product,
          attributes: ['id', 'name', 'sku', 'barcode', 'quantity'],
        },
      ],
    });

    if (!category) {
      return res.status(404).json({ message: 'Category not found' });
    }

    res.status(200).json({
      message: 'Category with products',
      data: category,
    });
  } catch (err) {
    console.error('Error fetching category:', err);
    res.status(500).json({ message: 'Internal server error' });
  }
};
//Update Category by Id

export const updateCategory=async(req,res)=>{
    const{error}=CategoryValidateSchema.validate(req.body);
    if(error)return res.status(403).json({message:error.details[0].message});
    const{id}=req.params;
    try{
        const[updated]= await Category.update(req.body,{where:{id}});
        if(updated===0){
            return res.status(404).json({ message: "Category not found" });
        }
        const updatedCategory = await Category.findByPk(id);
            res.status(200).json({ message: "Category updated", data: updatedCategory });

    } catch (err) {
    console.error("Error updating category:", err);
    res.status(500).json({ message: "Internal server error" });
}
}
//Delete category
export const deleteCategory = async (req, res) => {
  const { id } = req.params;
  try {
    const deleted = await Category.destroy({ where: { id } });
    if (deleted === 0) {
      return res.status(404).json({ message: "Category not found" });
    }
    res.status(200).json({ message: "Category deleted successfully" });
  } catch (err) {
    console.error("Error deleting category:", err);
    res.status(500).json({ message: "Internal server error" });
  }
};

// search category by name and return with products
export const searchCategoryWithProducts = async (req, res) => {
  try {
    const query = req.query.q;
    if (!query || query.trim() === '') {
      return res.status(400).json({ message: 'Search query is required' });
    }

    const category = await Category.findOne({
      where: {
          name: { [Op.like]: `%${query}%` },

      },
      include: [
        {
          model: Product,
          attributes: ['id', 'name', 'sku', 'barcode', 'quantity'],
        },
      ],
    });

    if (!category) {
      return res.status(404).json({ message: 'Category not found' });
    }

    res.status(200).json({
      message: 'Category with products',
      data: category,
    });
  } catch (err) {
    console.error('Error searching category:', err);
    res.status(500).json({ message: 'Internal server error' });
  }
};









