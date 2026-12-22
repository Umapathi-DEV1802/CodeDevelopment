const { Pool } = require("pg");

const pool = new Pool({
    host: "localhost",
    port: 5432,
    database: "vasireddy_coconuts_and_pooja_essentials",
    user: process.env.USER
});

module.exports = pool;