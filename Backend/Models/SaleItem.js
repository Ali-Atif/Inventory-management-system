import { Model } from 'sequelize';

class SaleItem extends Model {
  static init(sequelize, DataTypes) {
    return super.init(
      {
        id: {
          type: DataTypes.INTEGER,
          autoIncrement: true,
          primaryKey: true
        },
        sale_id: {
          type: DataTypes.INTEGER,
          allowNull: false,
          references: {
            model: 'sales',
            key: 'id'
          }
        },
        product_id: {
          type: DataTypes.INTEGER,
          allowNull: false,
          references: {
            model: 'products',
            key: 'id'
          }
        },
        quantity: {
          type: DataTypes.INTEGER,
          allowNull: false
        },
        sell_price: {
          type: DataTypes.FLOAT,
          allowNull: false
        },
        total_price: {
          type: DataTypes.FLOAT,
          allowNull: false
        }
      },
      {
        sequelize,
        modelName: 'SaleItem',
        tableName: 'sales_items',
        timestamps: false,
        underscored: true
      }
    );
  }

  static associate(models) {
    this.belongsTo(models.Sale, {
      foreignKey: 'sale_id',
      as: 'sale'
    });

    this.belongsTo(models.Product, {
      foreignKey: 'product_id',
      as: 'product'
    });
  }
}

export default SaleItem;
