const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Follow = sequelize.define("Follow",{});

module.exports = Follow;