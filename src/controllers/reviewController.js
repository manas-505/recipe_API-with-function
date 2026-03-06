const Review = require("../models/Review");

exports.addReview = async(req,res)=>{

 const {rating,comment} = req.body;
 const recipeId = req.params.recipeId;

 const existing =
 await Review.findOne({
   where:{
     userId:req.user.id,
     recipeId
   }
 });

 if(existing)
   return res
   .status(400)
   .json("Already reviewed");

 const review =
 await Review.create({
   rating,
   comment,
   userId:req.user.id,
   recipeId
 });

 res.json(review);
};
exports.updateReview = async(req,res)=>{

 await Review.update(
   req.body,
   {
     where:{
       id:req.params.id,
       userId:req.user.id
     }
   }
 );

 res.json("Review Updated");
};
exports.deleteReview = async(req,res)=>{

 await Review.destroy({
   where:{
     id:req.params.id,
     userId:req.user.id
   }
 });

 res.json("Review Deleted");
};
const User =
require("../models/User");

exports.getRecipeReviews =
async(req,res)=>{

 const reviews =
 await Review.findAll({
   where:{
     recipeId:req.params.recipeId
   },
   include:{
     model:User,
     attributes:["id","username"]
   }
 });

 res.json(reviews);
};




const { Sequelize } = require("sequelize");

exports.getAverageRating =
async(req,res)=>{

 const result =
 await Review.findOne({
   where:{
     recipeId:req.params.recipeId
   },
   attributes:[
     [
       Sequelize.fn(
         "AVG",
         Sequelize.col("rating")
       ),
       "averageRating"
     ]
   ]
 });

 res.json(result);
};