const {DataTypes} = require("sequelize");
const sequelize =
require("../config/database");

const Recipe = sequelize.define("Recipe",{

 title:{
 type:DataTypes.STRING,
 allowNull:false
},

 description:DataTypes.TEXT,

 ingredients:DataTypes.TEXT,

 instructions:DataTypes.TEXT,

 cookingTime:DataTypes.INTEGER,

 difficulty:{
   type:DataTypes.ENUM(
     "easy","medium","hard"
   )
 },

 category:DataTypes.STRING,

 image:DataTypes.STRING
});

module.exports = Recipe;