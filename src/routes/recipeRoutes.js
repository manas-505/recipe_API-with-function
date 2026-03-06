const router =require("express").Router();

const auth =require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");
const recipe =require("../controllers/recipeController");


router.post("/",auth,upload.single("image"),recipe.createRecipe);
router.get("/",recipe.getRecipes);
router.put("/:id",auth,upload.single("image"),recipe.updateRecipe);
router.delete("/:id",auth,upload.single("image"),recipe.deleteRecipe);
// router.post("/",auth,upload.single("image"),recipe.createRecipe);

module.exports = router;