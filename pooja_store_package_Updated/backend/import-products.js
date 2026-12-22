const fs = require("fs");
const path = require("path");
const vm = require("vm");
const pool = require("./database");

async function importProducts() {
    const html = fs.readFileSync(
        path.join(__dirname, "../index.html"),
        "utf8"
    );

    const start = html.indexOf("const PRODUCTS = [");
    const end = html.indexOf("const POOJA_KITS =", start);

    if (start === -1 || end === -1) {
        throw new Error("Product catalogue not found");
    }

    const section = html.slice(start, end);
    const productCode = section.slice(
        0,
        section.lastIndexOf("];") + 2
    );

    // Image data stays in index.html for now.
    const products = vm.runInNewContext(
        productCode + "\nPRODUCTS",
        { IMAGES: new Proxy({}, { get: () => null }) },
        { timeout: 1000 }
    );

    for (const product of products) {
        await pool.query(
            `INSERT INTO products
             (id, name, category, price, unit, description)
             VALUES ($1, $2, $3, $4, $5, $6)
             ON CONFLICT (id)
             DO UPDATE SET
                name = EXCLUDED.name,
                category = EXCLUDED.category,
                price = EXCLUDED.price,
                unit = EXCLUDED.unit,
                description = EXCLUDED.description`,
            [
                product.id,
                product.name,
                product.category,
                product.price,
                product.unit,
                product.desc || ""
            ]
        );
    }

    console.log(`Imported ${products.length} products`);
}

importProducts()
    .catch(console.error)
    .finally(() => pool.end());