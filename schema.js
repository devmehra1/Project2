const Joi = require("joi");

const listingSchema = Joi.object({
    listing: Joi.object({
        title: Joi.string().trim().min(1).required(),
        description: Joi.string().trim().min(1).required(),
        location: Joi.string().trim().min(1).required(),
        country: Joi.string().trim().min(1).required(),

        price: Joi.number().min(0).required(),

        image: Joi.object({
            url: Joi.string().allow("", null),
            filename: Joi.string().allow("", null)
        }).unknown(false).optional(),

        category: Joi.string()
            .valid(
                "Trending",
                "Rooms",
                "Iconic City",
                "Amazing Pools",
                "Treking",
                "Villa",
                "Hotels",
                "Camping",
                "Resort",
                "Arctic",
                "Others"
            )
            .required()
    }).unknown(false).required()
}).unknown(false);

const reviewSchema = Joi.object({
    review: Joi.object({
        rating: Joi.number().integer().min(1).max(5).required(),
        comment: Joi.string().trim().min(1).required()
    }).unknown(false).required()
}).unknown(false);

module.exports = { listingSchema, reviewSchema };
