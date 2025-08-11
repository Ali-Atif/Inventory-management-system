import { Model } from 'sequelize';

class Sale extends Model {
  static init(sequelize, DataTypes) {
    return super.init({
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
      },
      customer_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'customers',
          key: 'id'
        }
      },
      staff_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'staff',
          key: 'id'
        }
      },
      total_amount: {
        type: DataTypes.FLOAT,
        allowNull: false
      },
      sale_date: {
        type: DataTypes.DATE,
        allowNull: false
      },
      created_date: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
      }
    }, {
      sequelize,
      modelName: 'Sale',
      tableName: 'sales',
      timestamps: false, // because you're manually handling created_date
      underscored: true
    });
  }

  static associate(models) {
    // Sale belongs to a customer
    this.belongsTo(models.Customer, { foreignKey: 'customer_id' });

    // Sale done by a staff member
    this.belongsTo(models.Staff, { foreignKey: 'staff_id' });

    // Sale has many sale items
    this.hasMany(models.SaleItem, { foreignKey: 'sale_id' });
  }
}

export default Sale;
