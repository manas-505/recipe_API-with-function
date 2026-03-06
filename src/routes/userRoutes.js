const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const userCtrl =
require("../controllers/userController");

router.get("/profile",auth,userCtrl.getProfile);
router.put("/profile",auth,userCtrl.updateProfile);

module.exports = router;