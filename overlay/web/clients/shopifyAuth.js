import { getATFromSQL } from "../middlewares/helpers.js";
import { shopifyClient } from "./shopifyClient.js";

/**
 * Shopify auth — resolve an authenticated Admin GraphQL client for a shop.
 *
 * Reads the shop's access token from the SQLite session store and wraps it in a
 * `shopifyClient`. Use this from services/workers that run outside an embedded
 * admin request (no `res.locals.shopify.session`); request handlers behind
 * `validateAuthenticatedSession` can use the session directly instead.
 */
export const getClientForShop = async (shop) => {
  const rows = await getATFromSQL();
  const accessToken = rows.find((r) => r.shop === shop)?.accessToken;
  if (!accessToken) {
    throw new Error(`Access token not found for shop: ${shop}`);
  }
  return shopifyClient(shop, accessToken);
};

// Inside an admin request (behind validateAuthenticatedSession) the session is
// already on res.locals.shopify.session — no SQLite lookup needed.
export const getClientForSession = (session) =>
  shopifyClient(session.shop, session.accessToken);
