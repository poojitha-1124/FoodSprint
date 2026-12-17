const db = require("./db");

async function fixDb() {
  try {
    const query = "ALTER TABLE menu ADD COLUMN `delete` TINYINT(1) DEFAULT 0;";
    await db.promise().query(query);
    console.log("Successfully added 'delete' column to the 'menu' table.");
  } catch (error) {
    if (error.code === 'ER_DUP_FIELDNAME') {
      console.log("Column 'delete' already exists.");
    } else {
      console.error("Error adding column:", error.message);
    }
  } finally {
    process.exit(0);
  }
}

fixDb();
