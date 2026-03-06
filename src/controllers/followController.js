const Follow = require("../models/Follow");

exports.followUser = async(req,res)=>{

 if(req.user.id == req.params.userId)
   return res.json("Cannot follow yourself");

 await Follow.create({
   followerId:req.user.id,
   followingId:req.params.userId
 });

 res.json("User Followed");
};

exports.unfollowUser = async(req,res)=>{

 await Follow.destroy({
   where:{
     followerId:req.user.id,
     followingId:req.params.userId
   }
 });

 res.json("Unfollowed");
};

const User = require("../models/User");

exports.getFollowers = async(req,res)=>{

 const user =
 await User.findByPk(req.params.userId,{
   include:{
     association:"Followers",
     attributes:["id","username"]
   }
 });

 res.json(user.Followers);
};

exports.getFollowing = async(req,res)=>{

 const user =
 await User.findByPk(req.params.userId,{
   include:{
     association:"Following",
     attributes:["id","username"]
   }
 });

 res.json(user.Following);
};