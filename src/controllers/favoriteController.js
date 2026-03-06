const Favorite =
require("../models/Favorite");

exports.addFavorite = async(req,res)=>{

 await Favorite.create({
   userId:req.user.id,
   recipeId:req.params.recipeId
 });

 res.json("Added to favorites");
};
exports.removeFavorite = async(req,res)=>{

 await Favorite.destroy({
   where:{
     userId:req.user.id,
     recipeId:req.params.recipeId
   }
 });

 res.json("Removed");
};
const Recipe =
require("../models/Recipe");

exports.getFavorites = async(req,res)=>{

 const recipes =
 await Recipe.findAll({
   include:{
     model:require("../models/User"),
     where:{id:req.user.id},
     attributes:[]
   }
 });

 res.json(recipes);
};