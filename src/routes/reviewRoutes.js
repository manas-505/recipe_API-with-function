const router =
require("express").Router();

const auth =
require("../middleware/authMiddleware");

const review =
require("../controllers/reviewController");

router.post(
"/:recipeId",
auth,
review.addReview
);

router.put(
"/:id",
auth,
review.updateReview
);

router.delete(
"/:id",
auth,
review.deleteReview
);

router.get(
"/recipe/:recipeId",
review.getRecipeReviews
);

router.get(
"/average/:recipeId",
review.getAverageRating
);

module.exports = router;