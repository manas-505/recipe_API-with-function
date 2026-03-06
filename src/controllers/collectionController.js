const Collection =
require("../models/Collection");

exports.createCollection =
async(req,res)=>{

 const collection =
 await Collection.create({
   name:req.body.name,
   userId:req.user.id
 });

 res.json(collection);
};
exports.getCollections =
async(req,res)=>{

 const data =
 await Collection.findAll({
   where:{userId:req.user.id}
 });

 res.json(data);
};
const CollectionRecipe =
require("../models/CollectionRecipe");

exports.addRecipe =
async(req,res)=>{

 await CollectionRecipe.create({
   collectionId:req.params.collectionId,
   recipeId:req.body.recipeId
 });

 res.json("Recipe Added");
};
const Recipe =
require("../models/Recipe");

exports.getCollectionRecipes =
async(req,res)=>{

 const collection =
 await Collection.findByPk(
   req.params.collectionId,
   {include:Recipe}
 );

 res.json(collection);
};