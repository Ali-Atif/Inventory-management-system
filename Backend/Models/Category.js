import {Model} from 'sequelize';

class Category extends Model{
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
            description: {
                type: DataTypes.STRING,
                allowNull: true
            }
        }, {
            sequelize,
            modelName: 'Category',
            tableName: 'categories',
            timestamps: false, // Or true if you want createdAt/updatedAt
            underscored: true, // Optional: converts camelCase to snake_case in DB
        });
    }

    static associate(models) {
     this.hasMany(models.Product, {foreignKey: 'category_id',});
    }
}
export default Category;