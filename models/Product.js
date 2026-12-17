const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Product = sequelize.define('Product', {
  name:       { type: DataTypes.STRING, allowNull: false },
  stock:      { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
  demand:     { type: DataTypes.INTEGER, allowNull: false }, // D: permintaan/tahun
  unitPrice:  { type: DataTypes.FLOAT, allowNull: false },   // C: harga per unit
  categoryId: { type: DataTypes.INTEGER, allowNull: false }
});

module.exports = Product;