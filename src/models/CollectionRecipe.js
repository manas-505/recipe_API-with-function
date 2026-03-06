const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const CollectionRecipe = sequelize.define("CollectionRecipe", {
  collectionId: {
    type: DataTypes.INTEGER,
    primaryKey: true
  },
  recipeId: {
    type: DataTypes.INTEGER,
    primaryKey: true
  }
});

module.exports = CollectionRecipe;