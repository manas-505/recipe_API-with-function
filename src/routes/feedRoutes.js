const router =
require("express").Router();

const auth =
require("../middleware/authMiddleware");

const feed =
require("../controllers/feedController");

router.get("/",auth,feed.getFeed);

module.exports = router;