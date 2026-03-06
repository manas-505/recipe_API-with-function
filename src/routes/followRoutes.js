const router = require("express").Router();

const auth =
require("../middleware/authMiddleware");

const follow =
require("../controllers/followController");

router.post("/:userId",
auth,
follow.followUser);

router.delete("/:userId",
auth,
follow.unfollowUser);

router.get(
"/followers/:userId",
follow.getFollowers
);

router.get(
"/following/:userId",
follow.getFollowing
);

module.exports = router;