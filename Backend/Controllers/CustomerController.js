import { Customer, Sale } from "../Models/index.js";
import { customerValidationSchema } from "../Validations/CustomerValidation.js";
import sequelize from "../db/sequelize.js";
import { Op } from "sequelize";


// Get all customers with their sales
export const getAllCustomers = async (req, res) => {
  try {
    let { page = 1, limit = 30 } = req.query;
    page = parseInt(page);
    limit = parseInt(limit);
    const offset = (page - 1) * limit;

    const { count, rows } = await Customer.findAndCountAll({
      offset,
      limit,
      include: [
        {
          model: Sale,
          as: 'sales',
          attributes: ['sale_date', 'total_amount', 'staff_id', 'created_at']
        }
      ]
    });

    res.status(200).json({
      totalItems: count,
      totalPages: Math.ceil(count / limit),
      currentPage: page,
      data: rows,
    });
  } catch (error) {
    console.error("Error fetching customers:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};


// Get customer by ID with their sales
export const getCustomerById = async (req, res) => {
  const { id } = req.params;
  try {
    const customer = await Customer.findByPk(id, {
      include: [
        {
          model: Sale,
          as: 'sales',
          attributes: ['sale_date', 'total_amount', 'staff_id', 'created_at']
        }
      ]
    });

    if (!customer) {
      return res.status(404).json({ message: "Customer not found" });
    }

    res.status(200).json(customer);
  } catch (error) {
    console.error("Error fetching customer:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

/// Create a new customer
export const CreateCustomer = async (req, res) => {
  try {
    const { error } = customerValidationSchema.validate(req.body);
    if (error) {
      return res.status(400).json({ message: error.details[0].message });
    }

    const newCustomer = await Customer.create(req.body); // ✅ fixed name
    res.status(201).json({
      message: 'Customer created successfully',
      data: newCustomer,
    });

  } catch (error) {
    console.error('Error creating customer:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};
//update customer

export const UpdateCustomer = async (req, res) => {
  try {
    const { error } = customerValidationSchema.validate(req.body);
    if (error) {
      return res.status(400).json({ message: error.details[0].message }); // 400 is correct for validation
    }

    const { id } = req.params;

    const [updated] = await Customer.update(req.body, { where: { id } });
    if (updated === 0) {
      return res.status(404).json({ message: 'Customer not found' });
    }

    const updatedCustomer = await Customer.findByPk(id);
    res.status(200).json({
      message: 'Customer updated successfully',
      data: updatedCustomer,
    });

  } catch (err) {
    console.error('Error updating customer:', err);
    res.status(500).json({ message: 'Internal server error' });
  }
};

//delete customer
 export const DeleteCustomer = async(req,res)=>{
    try{
        const {id}= req.params
     const deleted= await Customer.destroy({where:{id}});
        if(deleted===0){
             return res.status(404).json({message:'customer not found'})
        }
        res.status(200).json({mesage:'customer delete successfully'})
     }catch (err) {
    console.error('Error deleting customer:', err);
    res.status(500).json({ message: 'Internal server error' });
}
}



//get customer by name 
export const searchCustomerWithSales = async (req, res) => {
  try {
    const query = req.query.q;
    if (!query || query.trim() === '') {
      return res.status(400).json({ message: 'Search query is required' });
    }

    const customers = await Customer.findAll({
      where: {
        name: { [Op.like]: `%${query}%` }
      },
      include: [
        {
          model: Sale,
          as: 'sales',
          attributes: ['sale_date', 'total_amount', 'staff_id', 'created_at']
        }
      ]
    });

    if (!customers || customers.length === 0) {
      return res.status(404).json({ message: 'No customers found' });
    }

    res.status(200).json({
      message: 'Matching customers with sales',
      data: customers
    });

  } catch (error) {
    console.error('Error searching customers:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};