const router = require("express").Router();

const auth =
require("../middleware/authMiddleware");

const admin =
require("../middleware/adminMiddleware");

const ctrl =
require("../controllers/adminController");

router.get("/users",auth,admin,ctrl.getAllUsers);

router.put("/ban/:userId",
auth,admin,ctrl.banUser);

router.put("/unban/:userId",
auth,admin,ctrl.unbanUser);

router.delete("/recipe/:recipeId",
auth,admin,ctrl.deleteRecipe);

router.delete("/review/:reviewId",
auth,admin,ctrl.deleteReview);

module.exports = router;