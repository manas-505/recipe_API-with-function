const Follow =
require("../models/Follow");

const Recipe =
require("../models/Recipe");

const Review =
require("../models/Review");

const User =
require("../models/User");

exports.getFeed = async(req,res)=>{

 const following =
 await Follow.findAll({
   where:{followerId:req.user.id}
 });

 const ids =
 following.map(f=>f.followingId);

 const recipes =
 await Recipe.findAll({
   where:{userId:ids},
   include:{
     model:User,
     attributes:["username"]
   }
 });

 const reviews =
 await Review.findAll({
   where:{userId:ids},
   include:[Recipe,User]
 });

 res.json({
   recipes,
   reviews
 });
};