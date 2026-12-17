const mysql = require('mysql2/promise');

async function test() {
  const db = await mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'Saichary1511*',
    database: 'campuseats',
  });
  
  const mobile = "1234567890";
  const userType = "delivery_boy";
  const email = "db_test@example.com";
  const hashedPassword = "fakehash";
  const name = "Test";

  try {
    // Delete if exists
    await db.query("DELETE FROM delivery WHERE email = ?", [email]);

    console.log("Inserting into delivery...");
    const [inserted] = await db.query("INSERT INTO delivery (name, email, password, moble_no, userType) VALUES (?, ?, ?, ?, ?)", [name, email, hashedPassword, mobile, userType]);
    
    console.log("insertId is:", inserted.insertId);
    
    console.log("Inserting into delivery_boy...");
    await db.query("INSERT INTO delivery_boy (id) VALUES (?)", [inserted.insertId]);
    console.log("Success!");
  } catch (err) {
    console.error("ERROR CAUGHT:");
    console.error(err);
  } finally {
    await db.query("DELETE FROM delivery WHERE email = ?", [email]).catch(() => {});
    await db.end();
  }
}
test();
