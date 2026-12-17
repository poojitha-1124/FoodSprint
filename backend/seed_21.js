require('dotenv').config();
const db = require('./db.js');

const items = [
  // Kumari Aunty Kitchen
  { name: 'Liver', price: 250, rating: 3.9, desc: 'Kumari Aunty Kitchen - Lunch - Liver', img: '/images/kumari_aunty_nonveg.png' },
  { name: 'Boti', price: 350, rating: 3.8, desc: 'Kumari Aunty Kitchen - Lunch - Boti', img: '/images/kumari_aunty_nonveg.png' },
  { name: 'Mutton Fry', price: 380, rating: 3.9, desc: 'Kumari Aunty Kitchen - Lunch - Mutton fry', img: '/images/kumari_aunty_nonveg.png' },
  { name: 'Bagara Rice', price: 200, rating: 3.7, desc: 'Kumari Aunty Kitchen - Lunch - Bagara rice', img: '/images/kumari_aunty_nonveg.png' },
  { name: 'Chicken Fry', price: 350, rating: 3.6, desc: 'Kumari Aunty Kitchen - Lunch - Chicken fry', img: '/images/kumari_aunty_nonveg.png' },
  // Pista House
  { name: 'Chicken Noodles', price: 250, rating: 4.0, desc: 'Pista House - Chinese - Chicken Noodles', img: '/images/pista_house_chinese.png' },
  { name: 'Veg Soft Noodles', price: 210, rating: 3.9, desc: 'Pista House - Chinese - Veg Soft Noodles', img: '/images/pista_house_chinese.png' },
  { name: 'Egg Fried Rice', price: 160, rating: 3.7, desc: 'Pista House - Chinese - Egg Fried Rice', img: '/images/pista_house_chinese.png' },
  { name: 'Chicken Manchurian', price: 250, rating: 4.1, desc: 'Pista House - Chinese - Chicken Manchurian', img: '/images/pista_house_chinese.png' },
  { name: 'Chicken Roll', price: 130, rating: 3.6, desc: 'Pista House - Chinese - Chicken Roll', img: '/images/pista_house_chinese.png' },
  { name: 'Chicken Frankie', price: 110, rating: 4.3, desc: 'Pista House - Chinese - Chicken Frankie', img: '/images/pista_house_chinese.png' },
  { name: 'Veg Fried Rice', price: 100, rating: 3.8, desc: 'Pista House - Chinese - Veg Fried Rice', img: '/images/pista_house_chinese.png' },
  { name: 'Egg Noodles', price: 190, rating: 3.8, desc: 'Pista House - Chinese - Egg Noodles', img: '/images/pista_house_chinese.png' },
  // Preethi Home Made
  { name: 'Pappu Charu', price: 40, rating: 4.1, desc: 'Preethi Home Made - Lunch - Pappu Charu', img: '/images/preethi_home_veg.png' },
  { name: 'Bendakaya Fry', price: 50, rating: 4.2, desc: 'Preethi Home Made - Lunch - Bendakaya Fry', img: '/images/preethi_home_veg.png' },
  { name: 'Chikkudukaya Curry', price: 45, rating: 4.3, desc: 'Preethi Home Made - Lunch - Chikkudukaya Curry', img: '/images/preethi_home_veg.png' },
  { name: 'Dhondakaya Fry', price: 46, rating: 4.0, desc: 'Preethi Home Made - Lunch - Dhondakaya Fry', img: '/images/preethi_home_veg.png' },
  { name: 'Guththivankaya masala', price: 40, rating: 4.1, desc: 'Preethi Home Made - Lunch - Guththivankaya masala', img: '/images/preethi_home_veg.png' },
  { name: 'Plain rice', price: 30, rating: 4.5, desc: 'Preethi Home Made - Lunch - Plain rice', img: '/images/preethi_home_veg.png' },
  { name: 'Ulva Charu', price: 50, rating: 4.6, desc: 'Preethi Home Made - Lunch - Ulva Charu', img: '/images/preethi_home_veg.png' },
  { name: 'Tomato Rasam', price: 30, rating: 4.3, desc: 'Preethi Home Made - Lunch - Tomato Rasam', img: '/images/preethi_home_veg.png' }
];

const vendorId = 24;

items.forEach(item => {
  db.query(
    "INSERT INTO menu (name, price, rating, description, image_url, vendor_id, availability) VALUES (?, ?, ?, ?, ?, ?, 15)",
    [item.name, item.price, item.rating, item.desc, item.img, vendorId],
    (err, result) => {
      if (err) console.error("Error inserting", item.name, err);
      else console.log("Inserted", item.name);
    }
  );
});

setTimeout(() => process.exit(0), 2000);
