const { Pool } = require("pg");
require("dotenv").config();

async function fix() {
  console.log("Menghubungkan ke database:", process.env.DATABASE_URL ? "Menggunakan DATABASE_URL" : "Lokal");

  const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: process.env.DATABASE_URL ? { rejectUnauthorized: false } : false
  });

  try {
    console.log("Menambahkan kolom store_id ke tabel products...");
    await pool.query(`
      ALTER TABLE products ADD COLUMN IF NOT EXISTS store_id INTEGER REFERENCES stores(id) ON DELETE SET NULL
    `);

    console.log("Menautkan produk yang sudah ada ke toko pusat masing-masing tenant...");
    await pool.query(`
      UPDATE products p
      SET store_id = s.id
      FROM stores s
      WHERE p.tenant_id = s.tenant_id AND p.store_id IS NULL
    `);

    console.log("✅ Berhasil! Kolom store_id telah ditambahkan ke tabel products.");
  } catch(e) {
    console.error("❌ Gagal:", e.message);
  } finally {
    await pool.end();
    process.exit(0);
  }
}

fix();
