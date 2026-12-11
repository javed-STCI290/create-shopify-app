import { shopifyRequest } from "../utils/helpers.js";
import { GET_PRODUCTS } from "../utils/graphQlQueries.js";
import { getClientForSession } from "../clients/shopifyAuth.js";

// Business logic only — no req/res here, so it can be reused from workers/tests.
export const getProductsService = async (session, first) => {
  const client = getClientForSession(session);
  const { data } = await shopifyRequest(client, GET_PRODUCTS, { first });
  return data.products.edges.map(({ node }) => node);
};
