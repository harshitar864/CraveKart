import { apiRequest } from "./http.js";

export function createOrder(order, token) {
  return apiRequest("/orders", { method: "POST", token, body: order });
}

export function getMyOrders(token) {
  return apiRequest("/orders/mine", { token });
}

export function getMyOrder(orderId, token) {
  return apiRequest(`/orders/${encodeURIComponent(orderId)}`, { token });
}
