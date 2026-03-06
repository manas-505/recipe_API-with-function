const Recipe =
require("../models/Recipe");

exports.createRecipe = async(req,res)=>{
 console.log("BODY:", req.body);   // ⭐ debug
 console.log("FILE:", req.file);   // ⭐ debug
 const recipe = await Recipe.create({
   ...req.body,
   image: req.file ? "/uploads/" + req.file.filename : null,
   userId:req.user.id
 });

 res.json(recipe);
};

// const Recipe = require("../models/Recipe");
const { Op } = require("sequelize");

exports.getRecipes = async (req, res) => {

 const {
   search,
   difficulty,
   category,
   maxTime,
   sortBy = "createdAt", 
   order="DESC",
   page = 1,
   limit = 5
 } = req.query;

 let whereCondition = {};

 /* ---------- SEARCH ---------- */
 if (search) {
   whereCondition[Op.or] = [
     { title: { [Op.like]: `%${search}%` }},
     { ingredients: { [Op.like]: `%${search}%` }}
   ];
 }

 /* ---------- FILTERS ---------- */

 if (difficulty)
   whereCondition.difficulty = difficulty;

 if (category)
   whereCondition.category = category;

 if (maxTime)
   whereCondition.cookingTime = {
     [Op.lte]: maxTime
   };

 /* ---------- PAGINATION ---------- */

 const offset = (page - 1) * limit;

 const recipes = await Recipe.findAndCountAll({
 where: whereCondition,
 limit: parseInt(limit),
 offset: parseInt(offset),
 order:[[sortBy,order]]
});

 res.json({
   totalRecipes: recipes.count,
   totalPages:
     Math.ceil(recipes.count / limit),
   currentPage: page,
   data: recipes.rows
 });

};

exports.updateRecipe =
async(req,res)=>{

 await Recipe.update(
   req.body,
   {where:{
      id:req.params.id,
      userId:req.user.id
   }}
 );

 res.json("Updated");
};

exports.deleteRecipe =
async(req,res)=>{

 await Recipe.destroy({
   where:{
     id:req.params.id,
     userId:req.user.id
   }
 });

 res.json("Deleted");
};