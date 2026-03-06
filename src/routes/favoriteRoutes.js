const router =
require("express").Router();

const auth =
require("../middleware/authMiddleware");

const fav =
require("../controllers/favoriteController");

router.post("/:recipeId",auth,fav.addFavorite);

router.delete("/:recipeId",
auth,fav.removeFavorite);

router.get("/",auth,fav.getFavorites);

module.exports = router;