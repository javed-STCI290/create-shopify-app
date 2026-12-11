import AppSuccess from "../middlewares/appSuccess.js";
import { catchAsync } from "../utils/helpers.js";
import { getProductsService } from "../services/productService.js";

export const getProducts = catchAsync(async (req, res) => {
  const first = Number(req.query.first ?? 10);
  const products = await getProductsService(res.locals.shopify.session, first);

  return new AppSuccess(res, {
    message: "Products fetched",
    data: { products },
  });
});
