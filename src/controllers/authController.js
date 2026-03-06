const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.register = async(req,res)=>{
   console.log("🔥 REGISTER API HIT");
   console.log("BODY:", req.body);
   const {username,email,password} = req.body;

   const hash = await bcrypt.hash(password,10);

   const user = await User.create({
       username,
       email,
       password:hash
   });

   res.json(user);
};


exports.login = async(req,res)=>{
   const {email,password}=req.body;

   const user = await User.findOne({where:{email}});

   if(!user)
      return res.status(404).json("User not found");
    if(user.isBanned)
      return res.status(403).json("User is banned");

   const valid =
      await bcrypt.compare(password,user.password);

   if(!valid)
      return res.status(400).json("Wrong password");

   const token = jwt.sign(
 {
   id:user.id,
   role:user.role
 },
 process.env.JWT_SECRET
);

   res.json({token});
};