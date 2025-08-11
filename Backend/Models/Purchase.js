import { Model } from 'sequelize';

class Purchase extends Model {
  static init(sequelize, DataTypes) {
    return super.init(
      {
        id: {
          type: DataTypes.INTEGER,
          autoIncrement: true,
          primaryKey: true,
        },
        staff_id: {
          type: DataTypes.INTEGER,
          allowNull: false,
          references: {
            model: 'staff',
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
        total_amount: {
          type: DataTypes.FLOAT,
          allowNull: false,
        },
        purchase_date: {
          type: DataTypes.DATE,
          allowNull: false,
        },
      },
      {
        sequelize,
        modelName: 'Purchase',
        tableName: 'purchase',
        timestamps: false,
        underscored: true,
      }
    );
  }

  static associate(models) {
    this.belongsTo(models.Staff, {
      foreignKey: 'staff_id',
      as: 'staff',
    });

    this.belongsTo(models.Supplier, {
      foreignKey: 'supplier_id',
      as: 'supplier',
    });

    this.hasMany(models.PurchaseItem, {
      foreignKey: 'purchase_id',
      as: 'items',
    });
  }
}

export default Purchase;
