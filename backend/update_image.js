require('dotenv').config();
const db = require('./db.js');

db.query(
  "UPDATE menu SET image_url = '/images/tomato_rasam_hd.png' WHERE name = 'Tomato Rasam'",
  (err, result) => {
    if (err) console.error(err);
    else console.log('Successfully updated Tomato Rasam image');
    process.exit(0);
  }
);
