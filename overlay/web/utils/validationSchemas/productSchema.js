import Joi from "joi";

export const getProductsQuery = Joi.object({
  first: Joi.number().integer().min(1).max(50),
});
