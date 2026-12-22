const express = require("express");
const path = require("path");
const pool = require("./database");

const app = express();
const PORT = 3000;

app.use(express.json());

// Get products from PostgreSQL
app.get("/api/products", async (req, res) => {
    try {
        const result = await pool.query(
            "SELECT * FROM products ORDER BY id"
        );

        res.json(result.rows);

    } catch (error) {
        console.error("Database error:", error.message);

        res.status(500).json({
            error: "Unable to retrieve products"
        });
    }
});

// Save customer orders to PostgreSQL
app.post("/api/orders", async (req, res) => {
    const {
        customer_name,
        customer_phone,
        delivery_address,
        order_method,
        items
    } = req.body;

    if (
        typeof customer_name !== "string" ||
        !customer_name.trim() ||
        typeof customer_phone !== "string" ||
        !/^[0-9+()\s-]{7,20}$/.test(customer_phone) ||
        typeof delivery_address !== "string" ||
        !delivery_address.trim() ||
        !["whatsapp", "online"].includes(order_method) ||
        !Array.isArray(items) ||
        items.length === 0 ||
        items.length > 100
    ) {
        return res.status(400).json({
            error: "Invalid order details"
        });
    }

    const client = await pool.connect();

    try {
        await client.query("BEGIN");

        let total = 0;
        const orderItems = [];

        for (const item of items) {
            if (
                typeof item.id !== "string" ||
                !Number.isInteger(item.quantity) ||
                item.quantity < 1 ||
                item.quantity > 100
            ) {
                throw new Error("Invalid product or quantity");
            }

            const result = await client.query(
                "SELECT id, price FROM products WHERE id = $1",
                [item.id]
            );

            if (result.rows.length === 0) {
                throw new Error("Product not found");
            }

            const product = result.rows[0];
            const price = Number(product.price);

            total += price * item.quantity;

            orderItems.push({
                id: product.id,
                quantity: item.quantity,
                price
            });
        }

        // Match the existing website's delivery calculation.
        const delivery = total >= 350 ? 0 : 40;
        total += delivery;

        const orderResult = await client.query(
            `INSERT INTO orders
             (customer_name, customer_phone,
              delivery_address, total_amount,
              order_method)
             VALUES ($1, $2, $3, $4, $5)
             RETURNING id`,
            [
                customer_name.trim(),
                customer_phone.trim(),
                delivery_address.trim(),
                total.toFixed(2),
                order_method
            ]
        );

        const orderId = orderResult.rows[0].id;

        for (const item of orderItems) {
            await client.query(
                `INSERT INTO order_items
                 (order_id, product_id, quantity, unit_price)
                 VALUES ($1, $2, $3, $4)`,
                [
                    orderId,
                    item.id,
                    item.quantity,
                    item.price
                ]
            );
        }

        await client.query("COMMIT");

        res.status(201).json({
            success: true,
            order_id: orderId,
            total_amount: total.toFixed(2),
            payment_status: "pending"
        });

    } catch (error) {
        await client.query("ROLLBACK");

        console.error("Order error:", error.message);

        res.status(400).json({
            error: "Unable to save order"
        });

    } finally {
        client.release();
    }
});

// Serve frontend files
app.use(express.static(path.join(__dirname, "../")));

// Test backend API
app.get("/api/status", (req, res) => {
    res.json({
        success: true,
        message: "Vasireddy's Coconuts and Pooja Essentials Backend Connected!"
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});