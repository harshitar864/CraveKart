import assert from "node:assert/strict";
import test from "node:test";
import { createOrderSchema } from "../src/validators/orderSchemas.js";

const validOrder = {
  customerName: "Customer Name",
  customerPhone: "+1 555 555 5555",
  deliveryAddress: {
    line1: "12 Example Road",
    line2: "",
    city: "Meerut",
    state: "Uttar Pradesh",
    postalCode: "250001",
  },
  items: [{ productId: "0123456789abcdef01234567", quantity: 2 }],
  paymentMethod: "cash_on_delivery",
};

test("order validation accepts a customer order without trusting client prices", () => {
  const result = createOrderSchema.safeParse(validOrder);
  assert.equal(result.success, true);
  assert.equal(result.data.items[0].quantity, 2);
});

test("order validation rejects client-supplied prices and invalid payment methods", () => {
  const result = createOrderSchema.safeParse({
    ...validOrder,
    items: [{ ...validOrder.items[0], price: 1 }],
    paymentMethod: "credit_card",
  });
  assert.equal(result.success, false);
});

test("order validation rejects invalid item ids and excessive quantities", () => {
  const result = createOrderSchema.safeParse({
    ...validOrder,
    items: [{ productId: "not-an-object-id", quantity: 100 }],
  });
  assert.equal(result.success, false);
});
