const User = require("../models/User");

exports.getProfile = async(req,res)=>{
   const user = await User.findByPk(req.user.id,{
      attributes:{exclude:["password"]}
   });

   res.json(user);
};
exports.updateProfile = async(req,res)=>{
   const {username,bio} = req.body;

   await User.update(
      {username,bio},
      {where:{id:req.user.id}}
   );

   res.json({msg:"Profile Updated"});
};