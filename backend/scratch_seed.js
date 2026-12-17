const db = require('./db');
const path = require('path');
const fs = require('fs');

const items = [
  {
    name: 'Idli & Sambar',
    price: 40,
    rating: 4.5,
    description: 'World Tastiest Tiffins - Soft, steamed rice cakes served with hot lentil soup (sambar) and coconut chutney. Light, healthy, and easy to digest.',
    imagePath: 'C:\\Users\\POOJITHA DONADULA\\.gemini\\antigravity\\brain\\6640dc37-89b3-451d-b0e5-75014677c3d4\\idli_sambar_1775745002140.png'
  },
  {
    name: 'Masala Dosa',
    price: 50,
    rating: 4.0,
    description: 'World Tastiest Tiffins - Crispy fermented rice crepe filled with spiced potato filling, served with chutney and sambar. A South Indian classic.',
    imagePath: 'C:\\Users\\POOJITHA DONADULA\\.gemini\\antigravity\\brain\\6640dc37-89b3-451d-b0e5-75014677c3d4\\masala_dosa_1775745017654.png'
  },
  {
    name: 'Plain Dosa',
    price: 40,
    rating: 4.2,
    description: 'World Tastiest Tiffins - Thin, crispy crepe made from fermented rice batter, served with chutney and sambar.',
    imagePath: 'C:\\Users\\POOJITHA DONADULA\\.gemini\\antigravity\\brain\\6640dc37-89b3-451d-b0e5-75014677c3d4\\plain_dosa_1775745035507.png'
  },
  {
    name: 'Upma',
    price: 30,
    rating: 3.5,
    description: 'World Tastiest Tiffins - A savory semolina dish cooked with vegetables, mustard seeds, and curry leaves. Simple and filling.',
    imagePath: 'C:\\Users\\POOJITHA DONADULA\\.gemini\\antigravity\\brain\\6640dc37-89b3-451d-b0e5-75014677c3d4\\upma_1775745054640.png'
  },
  {
    name: 'Pongal',
    price: 55,
    rating: 4.5,
    description: 'World Tastiest Tiffins - A comforting South Indian dish made with rice and lentils, seasoned with pepper, cumin, and ghee.',
    imagePath: 'C:\\Users\\POOJITHA DONADULA\\.gemini\\antigravity\\brain\\6640dc37-89b3-451d-b0e5-75014677c3d4\\pongal_1775745069392.png'
  },
  {
    name: 'Poori & Aloo Curry',
    price: 57,
    rating: 4.0,
    description: 'World Tastiest Tiffins - Deep-fried puffed bread served with spicy potato curry. A popular indulgent breakfast.',
    imagePath: 'C:\\Users\\POOJITHA DONADULA\\.gemini\\antigravity\\brain\\6640dc37-89b3-451d-b0e5-75014677c3d4\\poori_aloo_1775745086460.png'
  },
  {
    name: 'Vada (Medu Vada)',
    price: 45,
    rating: 3.9,
    description: 'World Tastiest Tiffins - Crispy fried lentil doughnuts, soft inside and crunchy outside, served with chutney and sambar.',
    imagePath: 'C:\\Users\\POOJITHA DONADULA\\.gemini\\antigravity\\brain\\6640dc37-89b3-451d-b0e5-75014677c3d4\\medu_vada_1775745101677.png'
  },
  {
    name: 'Bread Butter & Jam',
    price: 40,
    rating: 4.0,
    description: 'World Tastiest Tiffins - Toasted bread served with butter and fruit jam. A quick and classic breakfast choice.',
    imagePath: 'C:\\Users\\POOJITHA DONADULA\\.gemini\\antigravity\\brain\\6640dc37-89b3-451d-b0e5-75014677c3d4\\bread_butter_jam_1775745116397.png'
  },
  {
    name: 'Omelette',
    price: 40,
    rating: 4.2,
    description: 'World Tastiest Tiffins - Fluffy egg omelette with onions, chilies, and herbs. Served plain or with bread.',
    imagePath: 'C:\\Users\\POOJITHA DONADULA\\.gemini\\antigravity\\brain\\6640dc37-89b3-451d-b0e5-75014677c3d4\\omelette_1775745137960.png'
  },
  {
    name: 'Boiled Eggs',
    price: 35,
    rating: 4.4,
    description: 'World Tastiest Tiffins - Simple and protein-rich boiled eggs, served with a pinch of salt and pepper.',
    imagePath: 'C:\\Users\\POOJITHA DONADULA\\.gemini\\antigravity\\brain\\6640dc37-89b3-451d-b0e5-75014677c3d4\\boiled_eggs_1775745151038.png'
  }
];

async function seed() {
  console.log('Starting local seed...');
  const vendor_id = 24; // dakshith@gmail.com
  const category = 'Tiffins';
  const availability = 1;

  for (const item of items) {
    console.log(`Processing ${item.name}...`);
    try {
      const filename = path.basename(item.imagePath);
      const image_url = `/images/${filename}`;

      // 2. Insert into Database
      await db.promise().query(
        `INSERT INTO menu (vendor_id, name, description, price, category, image_url, availability, rating) 
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [vendor_id, item.name, item.description, item.price, category, image_url, availability, item.rating]
      );
      console.log(`Successfully added ${item.name} to database.`);
    } catch (e) {
      console.error(`Failed to process ${item.name}:`, e);
    }
  }

  console.log('Finished seeding!');
  process.exit(0);
}

seed();
