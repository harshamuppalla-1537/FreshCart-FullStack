
const express = require("express");
const router = express.Router();
const supabase = require("../supabase");

router.post("/", async (req, res) => {
  try {
    const { customer_name, delivery_address, items } = req.body;

    if (!customer_name || !delivery_address || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        error: "Customer name, delivery address and cart items are required."
      });
    }

    // Validate quantities and product IDs
    for (const item of items) {
      if (!item.product_id || !Number.isInteger(Number(item.quantity)) || Number(item.quantity) <= 0) {
        return res.status(400).json({
          error: "Invalid product ID or quantity."
        });
      }
    }

    // Get actual product details and prices from Supabase
    const productIds = [...new Set(items.map(item => item.product_id))];

    const { data: products, error: productError } = await supabase
      .from("products")
      .select("id, name, price, stock, is_active")
      .in("id", productIds);

    if (productError) throw productError;

    const productMap = new Map(
      products.map(product => [String(product.id), product])
    );

    let totalAmount = 0;
    const orderItems = [];

    for (const item of items) {
      const product = productMap.get(String(item.product_id));
      const quantity = Number(item.quantity);

      if (!product || !product.is_active) {
        return res.status(400).json({
          error: "One or more products are unavailable."
        });
      }

      if (product.stock != null && Number(product.stock) < quantity) {
        return res.status(400).json({
          error: `Insufficient stock for ${product.name}.`
        });
      }

      const unitPrice = Number(product.price);

      if (!Number.isFinite(unitPrice) || unitPrice < 0) {
        throw new Error("Invalid product price.");
      }

      const lineTotal = unitPrice * quantity;
      totalAmount += lineTotal;

      orderItems.push({
        product_id: product.id,
        product_name: product.name,
        quantity: quantity,
        unit_price: unitPrice,
        line_total: lineTotal
      });
    }

    // Save the main order
    const { data: order, error: orderError } = await supabase
      .from("orders")
      .insert([{
        customer_name: customer_name.trim(),
        delivery_address: delivery_address.trim(),
        total_amount: totalAmount,
        status: "pending"
      }])
      .select()
      .single();

    if (orderError) throw orderError;

    // Save individual order items
    const itemsToInsert = orderItems.map(item => ({
      ...item,
      order_id: order.id
    }));

    const { error: itemsError } = await supabase
      .from("order_items")
      .insert(itemsToInsert);

    if (itemsError) {
      // Remove the order if saving its items fails
      const { error: rollbackError } = await supabase
        .from("orders")
        .delete()
        .eq("id", order.id);

      if (rollbackError) {
        console.error("Order cleanup failed:", rollbackError);
      }

      throw itemsError;
    }

    return res.status(201).json({
      message: "Order placed successfully",
      order: order
    });

  } catch (error) {
    console.error("Order creation error:", error);

    return res.status(500).json({
      error: "Could not place order. Please try again."
    });
  }
});

module.exports = router;
