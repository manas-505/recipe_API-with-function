const router =
require("express").Router();

const auth =
require("../middleware/authMiddleware");

const ctrl =
require("../controllers/collectionController");

router.post("/",auth,ctrl.createCollection);

router.get("/",auth,ctrl.getCollections);

router.post("/:collectionId/recipes",
auth,ctrl.addRecipe);

router.get("/:collectionId",
auth,ctrl.getCollectionRecipes);

module.exports = router;