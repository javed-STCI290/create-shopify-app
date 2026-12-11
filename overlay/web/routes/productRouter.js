import { Router } from "express";
import { validateQuery } from "../middlewares/validations.js";
import { getProducts } from "../controllers/productController.js";
import { getProductsQuery } from "../utils/validationSchemas/productSchema.js";

const router = Router();

router.get("/", validateQuery(getProductsQuery), getProducts);

export default router;
