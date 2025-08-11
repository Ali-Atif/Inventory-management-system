// import { Model } from 'sequelize';
// import bcrypt from 'bcryptjs';

// class Staff extends Model {
//   static init(sequelize, DataTypes) {
//     return super.init({
//       id: {
//         type: DataTypes.INTEGER,
//         autoIncrement: true,
//         primaryKey: true
//       },
//       name: {
//         type: DataTypes.STRING,
//         allowNull: false
//       },
//       email: {
//         type: DataTypes.STRING,
//         allowNull: false,
//         unique: true,
//         validate: {
//           isEmail: true
//         }
//       },
//       role: {
//         type: DataTypes.ENUM('admin', 'staff'),
//         allowNull: false,
//         defaultValue: 'staff'
//       },
//       password: {
//         type: DataTypes.STRING,
//         allowNull: false
//       }
//     }, {
//       sequelize,
//       modelName: 'Staff',
//       tableName: 'staff',
//       timestamps: false,
//       underscored: true,
//       hooks: {
//         beforeCreate: async (staff) => {
//           const salt = await bcrypt.genSalt(10);
//           staff.password = await bcrypt.hash(staff.password, salt);
//            console.log("Hashed password:", staff.password);
//         },
//         beforeUpdate: async (staff) => {
//           if (staff.changed('password')) {
//             const salt = await bcrypt.genSalt(10);
//             staff.password = await bcrypt.hash(staff.password, salt);
//           }
//         }
//       }
//     });
//   }

//   async validate(password) {
//       if (!this.password) throw new Error("Password is undefined on instance");
//     return await bcrypt.compare(password, this.password);
//   }

//   static associate(models) {
//     this.hasMany(models.Sale, { foreignKey: 'staff_id' });
//   }
// }

// export default Staff;


import { Model } from 'sequelize';
import Purchase from '../Models/Purchase.js';
import bcrypt from 'bcryptjs';

class Staff extends Model {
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
      email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: {
          isEmail: true
        }
      },
      role: {
        type: DataTypes.ENUM('admin', 'staff'),
        allowNull: false,
        defaultValue: 'staff'
      },
      password: {
        type: DataTypes.STRING,
        allowNull: false
      }
    }, {
      sequelize,
      modelName: 'Staff',
      tableName: 'staff',
      timestamps: false,
      underscored: true,
      hooks: {
        beforeCreate: async (staff) => {
          const salt = await bcrypt.genSalt(10);
          staff.password = await bcrypt.hash(staff.password, salt);
          console.log("Hashed password:", staff.password);
        },
        beforeUpdate: async (staff) => {
          if (staff.changed('password')) {
            const salt = await bcrypt.genSalt(10);
            staff.password = await bcrypt.hash(staff.password, salt);
          }
        }
      }
    });
  }

  // ✅ Updated method name
//  async validatePassword(plainPassword) {
//   if (!this.password) {
//     throw new Error("Password is undefined on instance");
//   }
//   return await bcrypt.compare(plainPassword, this.password);
// }

  static associate(models) {
    this.hasMany(models.Sale, { foreignKey: 'staff_id' });
    Staff.hasMany(Purchase, { foreignKey: 'staff_id', as: 'purchases' });
  }
}

export default Staff;
