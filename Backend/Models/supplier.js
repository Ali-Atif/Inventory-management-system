import {Model} from 'sequelize';

class supplier extends Model {
    static init(sequelize, DataTypes) {
        return super.init({
            id: {
                type: DataTypes.INTEGER,
                autoIncrement: true,
                primaryKey: true
            },
            name: {
                type: DataTypes.STRING,
                allowNull: false
            },
            phone: {
                type: DataTypes.STRING,
                allowNull: false
            },
            email: {
                type: DataTypes.STRING,
                allowNull: false,
                validate: {
                    isEmail: true
                }
            },
            address: {
                type: DataTypes.STRING,
                allowNull: false
            }
        }, {
            sequelize,
            modelName: 'Supplier',
            tableName: 'suppliers',
            timestamps: false,
            underscored: true
        });
    }

    static associate(models) {
        this.hasMany(models.Purchase, { foreignKey: 'supplier_id' });
        this.hasMany(models.Product, { foreignKey: 'supplier_id' }); // ✅ Important line
    }
}

export default supplier;
