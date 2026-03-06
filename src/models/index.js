const User = require("./User");
const Recipe = require("./Recipe");
const Favorite = require("./Favorite");
const Collection = require("./Collection");
const CollectionRecipe =require("./CollectionRecipe");
const Review = require("./Review");
const Follow = require("./Follow");

User.hasMany(Recipe,{
   foreignKey:"userId"
});

Recipe.belongsTo(User,{
   foreignKey:"userId"
});
User.belongsToMany(Recipe,{
 through:Favorite,
 foreignKey:"userId"
});

Recipe.belongsToMany(User,{
 through:Favorite,
 foreignKey:"recipeId"
});
User.hasMany(Collection,{
 foreignKey:"userId"
});

Collection.belongsTo(User,{
 foreignKey:"userId"
});

Collection.belongsToMany(Recipe,{
 through:CollectionRecipe,
 foreignKey:"collectionId"
});

Recipe.belongsToMany(Collection,{
 through:CollectionRecipe,
 foreignKey:"recipeId"
});

User.hasMany(Review,{foreignKey:"userId"});
Review.belongsTo(User,{foreignKey:"userId"});

Recipe.hasMany(Review,{foreignKey:"recipeId"});
Review.belongsTo(Recipe,{foreignKey:"recipeId"});

User.belongsToMany(User,{
 as:"Followers",
 through:Follow,
 foreignKey:"followingId"
});

User.belongsToMany(User,{
 as:"Following",
 through:Follow,
 foreignKey:"followerId"
});