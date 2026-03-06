const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Collection = sequelize.define("Collection",{
   name:{
      type:DataTypes.STRING,
      allowNull:false
   }
});

module.exports = Collection;