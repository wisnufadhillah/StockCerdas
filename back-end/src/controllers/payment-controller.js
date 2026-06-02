const { pool } = require("../db/pool");
const midtransClient = require("midtrans-client");
const { env } = require("../config/env");

// Setup Midtrans Snap
const snap = new midtransClient.Snap({
  isProduction: env.midtrans.isProduction,
  serverKey: env.midtrans.serverKey,
  clientKey: env.midtrans.clientKey,
});

const apiClient = new midtransClient.CoreApi({
  isProduction: env.midtrans.isProduction,
  serverKey: env.midtrans.serverKey,
  clientKey: env.midtrans.clientKey,
});

async function checkout(req, res) {
  const { tenant_id, plan_name, amount, email, name } = req.body;

  if (!tenant_id || !plan_name || !amount) {
    return res.status(400).json({ status: "fail", message: "Data tidak lengkap" });
  }

  // Buat Order ID unik
  const orderId = `TRX-${tenant_id}-${Date.now()}`;

  try {
    // 1. Simpan ke database dengan status pending
    await pool.query(
      `INSERT INTO payments (order_id, tenant_id, plan_name, amount, transaction_status)
       VALUES ($1, $2, $3, $4, 'pending')`,
      [orderId, tenant_id, plan_name, amount]
    );

    // 2. Siapkan parameter Midtrans
    const parameter = {
      transaction_details: {
        order_id: orderId,
        gross_amount: amount,
      },
      customer_details: {
        first_name: name || "User",
        email: email || "user@stockcerdas.com",
      },
      item_details: [
        {
          id: plan_name,
          price: amount,
          quantity: 1,
          name: `Langganan Paket ${plan_name}`,
        },
      ],
    };

    // 3. Request Token ke Midtrans
    const transaction = await snap.createTransaction(parameter);

    // 4. Update tabel payments dengan token
    await pool.query(`UPDATE payments SET snap_token = $1 WHERE order_id = $2`, [
      transaction.token,
      orderId,
    ]);

    res.status(200).json({
      status: "success",
      data: {
        token: transaction.token,
        redirect_url: transaction.redirect_url,
      },
    });
  } catch (error) {
    console.error("Checkout Error:", error);
    res.status(500).json({ status: "error", message: "Gagal membuat transaksi" });
  }
}

async function webhook(req, res) {
  try {
    const notificationJson = req.body;
    
    // Verifikasi notifikasi asli langsung ke server Midtrans
    const statusResponse = await apiClient.transaction.notification(notificationJson);

    const orderId = statusResponse.order_id;
    const transactionStatus = statusResponse.transaction_status;
    const fraudStatus = statusResponse.fraud_status;
    const paymentType = statusResponse.payment_type;

    console.log(`WebHook received for Order ID: ${orderId}, Status: ${transactionStatus}`);

    // Update status transaksi di database
    await pool.query(
      `UPDATE payments 
       SET transaction_status = $1, payment_type = $2, updated_at = NOW()
       WHERE order_id = $3`,
      [transactionStatus, paymentType, orderId]
    );

    // Jika pembayaran sukses, update plan si Tenant
    if (
      transactionStatus === "capture" ||
      transactionStatus === "settlement"
    ) {
      if (transactionStatus === "capture" && fraudStatus === "challenge") {
        // Jangan berikan fitur dulu, masih direview
      } else {
        // Berikan fitur Pro/Premium
        const paymentRes = await pool.query(`SELECT tenant_id, plan_name FROM payments WHERE order_id = $1`, [orderId]);
        if (paymentRes.rowCount > 0) {
          const p = paymentRes.rows[0];
          await pool.query(`UPDATE tenants SET plan = $1 WHERE id = $2`, [p.plan_name, p.tenant_id]);
          console.log(`Tenant ${p.tenant_id} plan updated to ${p.plan_name}`);
        }
      }
    }

    res.status(200).json({ status: "success", message: "Webhook processed" });
  } catch (error) {
    console.error("Webhook Error:", error);
    res.status(500).json({ status: "error", message: "Gagal memproses webhook" });
  }
}

async function verify(req, res) {
  try {
    const { order_id } = req.body;
    if (!order_id) {
      return res.status(400).json({ status: "fail", message: "Order ID tidak disertakan" });
    }

    // Tanya status asli ke Midtrans API
    const statusResponse = await apiClient.transaction.status(order_id);
    const transactionStatus = statusResponse.transaction_status;
    const fraudStatus = statusResponse.fraud_status;
    const paymentType = statusResponse.payment_type;

    // Update status transaksi di database
    await pool.query(
      `UPDATE payments 
       SET transaction_status = $1, payment_type = $2, updated_at = NOW()
       WHERE order_id = $3`,
      [transactionStatus, paymentType, order_id]
    );

    // Jika pembayaran sukses, update plan si Tenant
    if (transactionStatus === "capture" || transactionStatus === "settlement") {
      if (transactionStatus === "capture" && fraudStatus === "challenge") {
        return res.status(200).json({ status: "pending", message: "Pembayaran sedang direview oleh bank" });
      } else {
        const paymentRes = await pool.query(`SELECT tenant_id, plan_name FROM payments WHERE order_id = $1`, [order_id]);
        if (paymentRes.rowCount > 0) {
          const p = paymentRes.rows[0];
          await pool.query(`UPDATE tenants SET plan = $1 WHERE id = $2`, [p.plan_name, p.tenant_id]);
          return res.status(200).json({ status: "success", plan: p.plan_name, message: "Paket berhasil diupdate" });
        }
      }
    }

    res.status(200).json({ status: "pending", message: "Status pembayaran: " + transactionStatus });
  } catch (error) {
    console.error("Verify Error:", error);
    res.status(500).json({ status: "error", message: "Gagal memverifikasi transaksi" });
  }
}

module.exports = { checkout, webhook, verify };
