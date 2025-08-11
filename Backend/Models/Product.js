import { Model } from 'sequelize';

class Product extends Model {
  static init(sequelize, DataTypes) {
    return super.init(
      {
        id: {
          type: DataTypes.INTEGER,
          autoIncrement: true,
          primaryKey: true,
        },
        name: {
          type: DataTypes.STRING,
          allowNull: false,
        },
        sku: {
          type: DataTypes.STRING,
          allowNull: true,
        },
        barcode: {
          type: DataTypes.STRING,
          allowNull: true,
        },
        category_id: {
          type: DataTypes.INTEGER,
          allowNull: false,
          references: {
            model: 'categories',
            key: 'id',
          },
        },
        supplier_id: {
          type: DataTypes.INTEGER,
          allowNull: false,
          references: {
            model: 'suppliers',
            key: 'id',
          },
        },
        quantity: {
          type: DataTypes.INTEGER,
          allowNull: false,
          defaultValue: 0,
        },
        buy_price: {
          type: DataTypes.FLOAT,
          allowNull: false,
        },
        sell_price: {
          type: DataTypes.FLOAT,
          allowNull: false,
        },
        expiry_date: {
          type: DataTypes.DATE,
          allowNull: true,
        },
        low_stock_threshold: {
          type: DataTypes.INTEGER,
          defaultValue: 3,
        },
      },
      {
        sequelize,
        modelName: 'Product',
        tableName: 'products',
        timestamps: false,
        underscored: true,
      }
    );
  }

  static associate(models) {
    this.belongsTo(models.Category, {
      foreignKey: 'category_id',
      as: 'category',
    });

    this.belongsTo(models.Supplier, {
      foreignKey: 'supplier_id',
      as: 'supplier',
    });

    this.hasMany(models.SaleItem, {
      foreignKey: 'product_id',
      as: 'saleItems',
    });

    this.hasMany(models.PurchaseItem, {
      foreignKey: 'product_id',
      as: 'purchaseItems',
    });
  }
}

export default Product;
