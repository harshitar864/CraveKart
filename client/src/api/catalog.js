import { apiRequest } from "./http.js";

export async function getCatalog() {
  const [productResponse, categoryResponse] = await Promise.all([
    apiRequest("/products"),
    apiRequest("/categories"),
  ]);
  return {
    products: productResponse.products,
    categories: categoryResponse.categories,
  };
}
