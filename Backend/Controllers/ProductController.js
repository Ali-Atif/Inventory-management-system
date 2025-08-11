import {Product} from '../Models/index.js';
import {ProductValidationSchema} from '../Validations/ProductValidation.js';
import sequelize from '../db/sequelize.js';
import { Op } from 'sequelize';
// get all products
export const getAllProducts = async (req, res) => {
  try {
    let{page=1, limit=30} = req.query;
    page = parseInt(page);
    limit = parseInt(limit);
    const offset = (page - 1) * limit;
    const{count,rows}= await Product.findAndCountAll({offset, limit});
    res.status(200).json({
     totalItems : count,
     totalPages : Math.ceil(count / limit),
    currentPage : page,
    data : rows,
    });
 }
 catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// get product by id
export const getProductById = async (req, res) => {
  const { id } = req.params;
  try {
    const product = await Product.findByPk(id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.status(200).json(product);
  } catch (error) {
    console.error('Error fetching product:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// create a new product
export const createProduct = async (req, res) => {
    try {
       const { error } = ProductValidationSchema.validate(req.body);
if (error) {
    return res.status(400).json({ message: error.details[0].message });
}

        const {name, sku, barcode, category_id, supplier_id, quantity, buy_price, sell_price, expiry_date} = req.body;
        const newProduct = await Product.create({
            name,
            sku,
            barcode,
            category_id,
            supplier_id,
            quantity,
            buy_price,
            sell_price,
            expiry_date
        });
        res.status(201).json({message:"product crearted successfully",newProduct});
    } catch (error) {
        console.error('Error creating product:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
}

// update a product
export const updateProduct = async (req, res) => {
    try {
     const {error} = ProductValidationSchema.validate(req.body);
        if (error) {
          return res.status(400).json({ message: error.error.details[0].message });
        }
        const { id } = req.params;
        const updatedProduct = await Product.update(req.body,{where: {id}});
        if(updatedProduct[0]=== 0) {
            return res.status(404).json({ message: 'Product not found' });
        }
        const product = await Product.findByPk(id);
        res.status(200).json({message: "Product  found",product});
   
    } catch (error) {
        console.error('Error updating product:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
}

// delete a product
export const deleteProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const deleted= await Product.destroy({ where: { id } });
        if (deleted === 0) {
            return res.status(404).json({ message: 'Product not found' });
        };
            res.status(200).json({ message: 'Product deleted successfully.' });
    } catch (error) {
        console.error('Error deleting product:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
}

//low stock threshold

export const getLowStockThreshold = async (req,res)=>{
  try{
    const lowStock=await Product.findAll({
      where:{
        quantity:{[Op.lte]: sequelize.col("low_stock_threshold")}
      }
    });
        res.status(200).json({ message: "Low stock products", data: lowStock });

  } catch (err) {
    console.error("Error fetching low stock products:", err);
    res.status(500).json({ message: "Internal server error" });
}
}
//search filter 
export const searchProduct= async(req,res)=>{
  try{
    const query= req.query.q;
    if(!query||query.trim()===''){
      return res.status(404).json({message:'search query is required'})
    }
    const result = await Product.findAll({
      where:{
        [Op.or]: [
          {name:{[Op.like]:`%${query}%`}},
          {barcode:{[Op.like]:`%${query}%`}},
          {sku:{[Op.like]:`%${query}%`}},

        ]
      }
  });
  res.status(200).json({message:'search result',data:result})
  }catch(error){
     console.error("error searching products:",error)
         res.status(500).json({ message: "Internal server error" });
  }
}