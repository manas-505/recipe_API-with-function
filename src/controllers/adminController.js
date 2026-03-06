const User = require("../models/User");

exports.getAllUsers = async(req,res)=>{
 const users =
 await User.findAll({
   attributes:{exclude:["password"]}
 });

 res.json(users);
};

exports.banUser = async(req,res)=>{

 await User.update(
  {isBanned:true},
  {where:{id:req.params.userId}}
 );

 res.json("User banned");
};

exports.unbanUser = async(req,res)=>{

 await User.update(
  {isBanned:false},
  {where:{id:req.params.userId}}
 );

 res.json("User unbanned");
};

const Recipe = require("../models/Recipe");

exports.deleteRecipe = async(req,res)=>{

 await Recipe.destroy({
  where:{id:req.params.recipeId}
 });

 res.json("Recipe removed");
};

const Review = require("../models/Review");

exports.deleteReview = async(req,res)=>{

 await Review.destroy({
  where:{id:req.params.reviewId}
 });

 res.json("Review removed");
};