const { pool } = require("./src/db/pool");

async function migrate() {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");

    // Pastikan kolom plan ada di tenants
    await client.query(`
      ALTER TABLE tenants 
      ADD COLUMN IF NOT EXISTS plan VARCHAR(50) DEFAULT 'free';
    `);

    // Buat tabel payments
    await client.query(`
      CREATE TABLE IF NOT EXISTS payments (
        order_id VARCHAR(100) PRIMARY KEY,
        tenant_id INTEGER REFERENCES tenants(id) ON DELETE CASCADE,
        plan_name VARCHAR(50) NOT NULL,
        amount NUMERIC(12, 2) NOT NULL,
        payment_type VARCHAR(50),
        transaction_status VARCHAR(50) DEFAULT 'pending',
        midtrans_transaction_id VARCHAR(100),
        snap_token VARCHAR(255),
        created_at TIMESTAMPTZ DEFAULT NOW(),
        updated_at TIMESTAMPTZ DEFAULT NOW()
      );
    `);

    await client.query("COMMIT");
    console.log("Migration successful!");
  } catch (error) {
    await client.query("ROLLBACK");
    console.error("Migration failed:", error);
  } finally {
    client.release();
    pool.end();
  }
}

migrate();
