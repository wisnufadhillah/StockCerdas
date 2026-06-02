require('dotenv').config({path: '.env'});
const { pool } = require('./src/db/pool');

pool.query("UPDATE tenants SET plan = 'pro' WHERE email = 'prabowo02@gmail.com'")
  .then(() => {
    console.log('DB updated to PRO for Prabowo');
    process.exit(0);
  })
  .catch(e => {
    console.error(e);
    process.exit(1);
  });
