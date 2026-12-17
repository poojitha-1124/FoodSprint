require('dotenv').config();
const fs = require('fs');
const path = require('path');
const db = require('./db.js');

const srcDir = 'd:/FoodSprint/images/';
const destDir = 'd:/FoodSprint/CampusEats/frontend/public/images/';

fs.readdir(srcDir, (err, files) => {
  if (err) throw err;

  files.forEach(file => {
    const fullPath = path.join(srcDir, file);
    if (!fs.statSync(fullPath).isFile()) return;

    // Detect format
    const fd = fs.openSync(fullPath, 'r');
    const buf = Buffer.alloc(4);
    fs.readSync(fd, buf, 0, 4, 0);
    fs.closeSync(fd);
    
    const hex = buf.toString('hex').toUpperCase();
    let ext = '.png'; // default fallback
    if (hex.startsWith('FFD8')) ext = '.jpg';
    else if (hex.startsWith('89504E47')) ext = '.png';
    else if (hex.startsWith('52494646')) ext = '.webp';
    else if (hex.startsWith('47494638')) ext = '.gif';

    // Normalize name for SQL lookup. 
    // e.g., 'cchicken roll' (might be a typo for Chicken Roll)
    // Actually the user has 'cchicken roll', let's fix it carefully.
    let lookupName = file;
    if (lookupName === 'cchicken roll') lookupName = 'Chicken Roll';
    
    const webFileName = file.replace(/ /g, '_') + ext;
    const destPath = path.join(destDir, webFileName);

    // Copy file
    fs.copyFileSync(fullPath, destPath);
    console.log(`Copied ${file} -> ${webFileName}`);

    // Update DB
    db.query(
      "UPDATE menu SET image_url = ? WHERE name LIKE ?", 
      ['/images/' + webFileName, lookupName], 
      (dbErr, result) => {
        if (dbErr) console.error("Error for", lookupName, dbErr.message);
        else console.log(`DB updated for "${lookupName}": ${result.affectedRows} rows affected`);
      }
    );
  });
});

setTimeout(() => process.exit(0), 4000);
