
# Campus Eats - Food Ordering Platform for Campus 🍔🍳🍜

Welcome to **Campus Eats**, a comprehensive food ordering platform designed specifically for college campuses! This platform makes it easy for students, local shops, and delivery personnel to interact seamlessly. With an intuitive interface and advanced functionalities, Campus Eats takes campus food ordering to the next level. 🎉

---

## Key Features 🔧

### For Students 👨‍🎓

- **Order Food Anytime**: Browse and order from your favorite campus restaurants and shops.
- **Real-Time Tracking**: Track your food delivery in real time with an interactive map powered by **Leaflet.js**.
- **AI Chatbot**: Get assistance with our AI-powered chatbot for queries and recommendations.
- **Personalized Recommendations**: Enjoy AI-driven food recommendations based on your preferences.

### For Admins 💻

- **User Management**: Manage users, delivery personnel, and vendors efficiently.
- **Order Insights**: Monitor real-time orders and track platform performance.
- **Notifications**: Send important notifications to users and delivery staff.

### For Delivery Personnel 🚓

- **Order Notifications**: Receive instant notifications for new delivery assignments.
- **Delivery Path Assistance**: Get optimized delivery paths to ensure fast and efficient service.

---

## Tech Stack 🛠️

### Frontend 🔢

- **React.js**: For building a dynamic and responsive user interface.
- **Tailwind CSS**: For creating beautiful, modern, and responsive designs.

### Backend 🔧

- **Express.js**: Main backend for handling API requests and server-side logic.

### Database 📂

- **MySQL**: Robust database to manage user, order, and delivery data.

### Mapping 🌍

- **Leaflet.js**: For real-time interactive maps to track food delivery.

### Notifications 🔔

- **Real-Time Updates**: Ensure timely notifications for users and delivery personnel.

### AI Integration 🤖

- AI-powered chatbot for support and smart food recommendations.

---

## Setup & Installation 🚀

### 1. Database Setup
1. Use MySQL to create a database.
2. Import the provided SQL dump located at `Databases/Single file/single_file_for_Dump.sql` into your local database.
3. Ensure your MySQL server is running properly.

### 2. Backend Setup
1. Open a terminal, navigate to the `backend` folder:
   ```bash
   cd backend
   ```
2. Install the required dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `backend` directory based on the app's requirements (add your database connection credentials, API keys, etc.).
4. Start the backend Node.js server:
   ```bash
   node index.js
   ```

### 3. Frontend Setup
1. Open a new terminal window and navigate to the `frontend` folder:
   ```bash
   cd frontend
   ```
2. Install the frontend dependencies:
   ```bash
   npm install
   ```
3. Set up frontend environment variables by creating a `.env` file in the `frontend` directory if necessary.
4. Start the React development server:
   ```bash
   npm start
   ```
The app should now be running locally. You can access the UI through the port provided by the development server.

---

## Usage 🍽️

1. **Users**: Sign up, browse food options, place an order, and track delivery.
2. **Admin**: Log in to manage the platform, view insights, and send notifications.
3. **Delivery Staff**: Accept orders and use the map to deliver food efficiently.

---

## Contributing 📢

We welcome contributions to Campus Eats! To contribute:

1. Fork the repository.
2. Create a new branch for your feature/bug fix.
3. Commit your changes and push to your branch.
4. Create a pull request.

---

## License 🔒

This project is licensed under the **GPL-3.0 License**. Feel free to use, modify, and distribute it under the terms of the GPL-3.0.

**Disclaimer**: This software is provided "as is" without warranty of any kind. The developers are not responsible for any misuse or unintended consequences arising from the use of this platform.

---

Happy Ordering! 🍔🍜🍳

# FoodSprint
FoodSprint is a food delivery platform that connects restaurants and home-made chefs. It enables users to order meals and pre-book homemade lunch boxes, providing healthy, affordable food while supporting local home chefs through a seamless ordering experience.

