import { pool } from "./pool";
import { schemaSql } from "./schema";

async function setup() {
  await pool.query(schemaSql);
}

setup()
  .then(async () => {
    console.log("Database schema is ready.");
    await pool.end();
  })
  .catch(async (error) => {
    console.error(error);
    await pool.end();
    process.exit(1);
  });
