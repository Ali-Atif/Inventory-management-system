import { Model } from 'sequelize';

class PurchaseItem extends Model {
  static init(sequelize, DataTypes) {
    return super.init(
      {
        id: {
          type: DataTypes.INTEGER,
          autoIncrement: true,
          primaryKey: true,
        },
        purchase_id: {
          type: DataTypes.INTEGER,
          allowNull: false,
          references: {
            model: 'purchases',
            key: 'id',
          },
        },
        product_id: {
          type: DataTypes.INTEGER,
          allowNull: false,
          references: {
            model: 'products',
            key: 'id',
          },
        },
        quantity: {
          type: DataTypes.INTEGER,
          allowNull: false,
        },
        cost_price: {
          type: DataTypes.FLOAT,
          allowNull: false,
        },
        total_price: {
          type: DataTypes.FLOAT,
          allowNull: false,
        },
      },
      {
        sequelize,
        modelName: 'PurchaseItem',
        tableName: 'purchase_items',
        timestamps: false,
        underscored: true,
      }
    );
  }

  static associate(models) {
    this.belongsTo(models.Purchase, {
      foreignKey: 'purchase_id',
      as: 'purchase'
    });

    this.belongsTo(models.Product, {
      foreignKey: 'product_id',
      as: 'product'
    });
  }
}

export default PurchaseItem;
