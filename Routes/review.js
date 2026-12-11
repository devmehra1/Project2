const express = require('express');
const router = express.Router({mergeParams: true});
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const Review = require("../models/review.js");
const Listing = require("../models/listing.js");
const {validateReview, isLoggedIn,isReviewAuthor} = require("../middleware.js");
const reviewController = require("../controllers/reviews.js")

router.param("reviewId", (req, res, next, reviewId) => {
    if (!/^[0-9a-fA-F]{24}$/.test(reviewId)) {
        return next(new ExpressError(400, "Invalid Review ID"));
    }
    next();
});

// Post Review Route
router.post("/",isLoggedIn ,validateReview,wrapAsync(reviewController.createReview));

// Delete Review Route
router.delete("/:reviewId",isLoggedIn,isReviewAuthor, wrapAsync(reviewController.destroyReview));

module.exports = router;