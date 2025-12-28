const { Sequelize, DataTypes } = require('sequelize');
const db = require('../../config/db');

const IPO = db.define('IPO', {
  id: {
    type: DataTypes.STRING,
    primaryKey: true,
    allowNull: false,
  },
  companyName: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  sector: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  openDate: {
    type: DataTypes.DATE,
    allowNull: false,
  },
  closeDate: {
    type: DataTypes.DATE,
    allowNull: false,
  },
  priceRange: {
    type: DataTypes.JSONB,
    allowNull: false,
  },
  lotSize: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  issueSize: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
  rhpLink: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  listingDate: {
    type: DataTypes.DATE,
    allowNull: false,
  },
  leadManagers: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  registrar: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  status: {
    type: DataTypes.ENUM('upcoming', 'open', 'closing-soon', 'closed', 'listed'),
    allowNull: false,
  },
  createdAt: {
    type: DataTypes.DATE,
    defaultValue: Sequelize.NOW,
  },
  updatedAt: {
    type: DataTypes.DATE,
    defaultValue: Sequelize.NOW,
  },
}, {
  timestamps: true,
});

module.exports = IPO;