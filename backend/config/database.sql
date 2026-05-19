-- FoodRush Database Schema
CREATE DATABASE IF NOT EXISTS foodrush_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE foodrush_db;

-- Users table
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    avatar VARCHAR(255) DEFAULT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Categories table
CREATE TABLE IF NOT EXISTS categories (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    icon VARCHAR(10) DEFAULT '🍽️',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Foods table
CREATE TABLE IF NOT EXISTS foods (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    category_id INT NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    rating DECIMAL(3,1) DEFAULT 4.5,
    reviews INT DEFAULT 0,
    delivery_time INT DEFAULT 20,
    calories INT DEFAULT 400,
    badge VARCHAR(50) DEFAULT NULL,
    description TEXT,
    image VARCHAR(10) DEFAULT '🍽️',
    color VARCHAR(20) DEFAULT '#FF6B35',
    is_active TINYINT(1) DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE CASCADE
);

-- Food tags table
CREATE TABLE IF NOT EXISTS food_tags (
    id INT AUTO_INCREMENT PRIMARY KEY,
    food_id INT NOT NULL,
    tag VARCHAR(50) NOT NULL,
    FOREIGN KEY (food_id) REFERENCES foods(id) ON DELETE CASCADE
);

-- Food ingredients table
CREATE TABLE IF NOT EXISTS food_ingredients (
    id INT AUTO_INCREMENT PRIMARY KEY,
    food_id INT NOT NULL,
    ingredient VARCHAR(100) NOT NULL,
    FOREIGN KEY (food_id) REFERENCES foods(id) ON DELETE CASCADE
);

-- Recipe steps table
CREATE TABLE IF NOT EXISTS recipe_steps (
    id INT AUTO_INCREMENT PRIMARY KEY,
    food_id INT NOT NULL,
    step_number INT NOT NULL,
    title VARCHAR(100) NOT NULL,
    description TEXT NOT NULL,
    time_required VARCHAR(20) DEFAULT '5 min',
    FOREIGN KEY (food_id) REFERENCES foods(id) ON DELETE CASCADE
);

-- Wishlist table
CREATE TABLE IF NOT EXISTS wishlist (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    food_id INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY unique_wish (user_id, food_id),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (food_id) REFERENCES foods(id) ON DELETE CASCADE
);

-- Orders table
CREATE TABLE IF NOT EXISTS orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    total_amount DECIMAL(10,2) NOT NULL,
    status ENUM('pending','preparing','on_the_way','delivered','cancelled') DEFAULT 'pending',
    delivery_address TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Order items table
CREATE TABLE IF NOT EXISTS order_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT NOT NULL,
    food_id INT NOT NULL,
    quantity INT NOT NULL DEFAULT 1,
    unit_price DECIMAL(10,2) NOT NULL,
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
    FOREIGN KEY (food_id) REFERENCES foods(id) ON DELETE CASCADE
);

-- ===================== SEED DATA =====================

INSERT INTO categories (name, icon) VALUES
('Indian', '🍛'),
('Italian', '🍕'),
('Japanese', '🍱'),
('American', '🍔'),
('Healthy', '🥗'),
('South Indian', '🫓');

INSERT INTO foods (name, category_id, price, rating, reviews, delivery_time, calories, badge, description, image, color) VALUES
('Spicy Butter Chicken', 1, 299, 4.8, 2341, 20, 450, '🔥 Bestseller', 'Tender chicken pieces in a rich, velvety tomato-butter sauce infused with aromatic spices. A classic North Indian dish served with buttery naan.', '🍛', '#FF6B35'),
('Truffle Margherita Pizza', 2, 449, 4.9, 1876, 25, 680, '⭐ Chef\'s Pick', 'Hand-stretched sourdough base topped with San Marzano tomato sauce, fresh buffalo mozzarella, basil, and a luxurious truffle oil drizzle.', '🍕', '#E63946'),
('Dragon Roll Sushi', 3, 599, 4.7, 987, 35, 320, '🆕 New', 'An inside-out roll with tempura shrimp and cucumber core, topped with avocado slices, tobiko, and sriracha mayo drizzle.', '🍱', '#2D6A4F'),
('Smoke BBQ Burger', 4, 349, 4.6, 3102, 18, 780, '🔥 Hot Deal', 'Double smash patty with aged cheddar, caramelized onions, house-made pickles, crispy bacon, and signature smoke BBQ sauce in a brioche bun.', '🍔', '#C77DFF'),
('Açaí Power Bowl', 5, 279, 4.5, 654, 15, 290, '💚 Healthy', 'Thick blended açaí base loaded with fresh banana, mango, granola, chia seeds, coconut flakes, and local honey drizzle.', '🥗', '#7B2D8B'),
('Masala Dosa', 6, 149, 4.9, 4521, 12, 380, '❤️ Local Fav', 'Paper-thin fermented rice crepe filled with spiced potato masala, served with coconut chutney and hot sambar. An iconic South Indian breakfast.', '🫓', '#F4A261');

INSERT INTO food_tags (food_id, tag) VALUES
(1,'Spicy'),(1,'Creamy'),(1,'Non-Veg'),
(2,'Vegetarian'),(2,'Cheesy'),(2,'Wood-fired'),
(3,'Raw'),(3,'Gluten-Free'),(3,'Premium'),
(4,'Beef'),(4,'Smoky'),(4,'Indulgent'),
(5,'Vegan'),(5,'Antioxidant'),(5,'Gluten-Free'),
(6,'Vegan'),(6,'Crispy'),(6,'Traditional');

INSERT INTO food_ingredients (food_id, ingredient) VALUES
(1,'500g Chicken'),(1,'200ml Cream'),(1,'100g Butter'),(1,'3 Tomatoes'),(1,'Spices'),(1,'Ginger-Garlic Paste'),
(2,'Sourdough Dough'),(2,'San Marzano Tomatoes'),(2,'Buffalo Mozzarella'),(2,'Fresh Basil'),(2,'Truffle Oil'),(2,'Sea Salt'),
(3,'Sushi Rice'),(3,'Nori'),(3,'Shrimp Tempura'),(3,'Cucumber'),(3,'Avocado'),(3,'Tobiko'),(3,'Sriracha Mayo'),
(4,'Double Beef Patty'),(4,'Aged Cheddar'),(4,'Brioche Bun'),(4,'Bacon'),(4,'Caramelized Onions'),(4,'BBQ Sauce'),(4,'Pickles'),
(5,'Açaí Packets'),(5,'Frozen Banana'),(5,'Mango'),(5,'Granola'),(5,'Chia Seeds'),(5,'Coconut Flakes'),(5,'Honey'),
(6,'Dosa Batter'),(6,'Potatoes'),(6,'Mustard Seeds'),(6,'Curry Leaves'),(6,'Turmeric'),(6,'Coconut Chutney'),(6,'Sambar');

INSERT INTO recipe_steps (food_id, step_number, title, description, time_required) VALUES
(1,1,'Marinate Chicken','Mix chicken with yogurt, turmeric, red chili, and garam masala. Rest for 2 hours.','2 hrs'),
(1,2,'Prepare Tomato Base','Sauté onions until golden, add ginger-garlic paste, cook tomatoes until oil separates.','15 min'),
(1,3,'Cook Chicken','Grill or pan-fry marinated chicken until charred. Set aside.','10 min'),
(1,4,'Make Butter Sauce','Blend tomato base smooth, add butter, cream, kasuri methi and simmer.','10 min'),
(1,5,'Combine & Serve','Add chicken to sauce, simmer 5 minutes. Garnish with cream and cilantro.','5 min'),
(2,1,'Prepare Dough','Stretch sourdough dough into 12-inch circle on floured surface.','5 min'),
(2,2,'Apply Sauce','Spread crushed San Marzano tomatoes evenly, leaving 1-inch border.','2 min'),
(2,3,'Add Toppings','Tear mozzarella and distribute evenly. Season with sea salt and pepper.','3 min'),
(2,4,'Bake Hot','Bake at 280°C for 8-10 minutes until crust is charred and cheese bubbles.','10 min'),
(2,5,'Finish & Serve','Drizzle truffle oil, top with fresh basil leaves. Slice and serve immediately.','2 min'),
(3,1,'Prepare Sushi Rice','Cook short-grain rice, season with rice vinegar, sugar and salt while warm.','30 min'),
(3,2,'Make Tempura Shrimp','Coat shrimp in light tempura batter, fry at 180°C until golden.','8 min'),
(3,3,'Roll Inside-Out','Spread rice on nori, flip, add shrimp and cucumber, roll tightly with mat.','5 min'),
(3,4,'Top with Avocado','Fan sliced avocado over roll, press gently with plastic wrap to shape.','3 min'),
(3,5,'Garnish & Slice','Add tobiko and sriracha mayo. Slice into 8 pieces with wet sharp knife.','3 min'),
(4,1,'Smash Patties','Ball 100g beef, place on hot cast iron, smash thin, season generously with salt.','3 min'),
(4,2,'Add Cheese','When edges crisp, add cheddar slice, cover 30 seconds to melt perfectly.','1 min'),
(4,3,'Toast Bun','Butter brioche bun halves, toast on griddle until golden brown.','2 min'),
(4,4,'Cook Bacon','Fry bacon until crispy, drain on paper towel.','5 min'),
(4,5,'Build Burger','Layer: sauce, pickles, onions, double patty, bacon. Crown with bun top.','2 min'),
(5,1,'Blend Base','Blend frozen açaí packets with banana and minimal almond milk until thick.','3 min'),
(5,2,'Pour & Shape','Pour thick blend into bowl, smooth top with back of spoon.','1 min'),
(5,3,'Add Granola','Sprinkle granola in a strip across the center for crunch.','1 min'),
(5,4,'Arrange Toppings','Fan mango slices on one side, add banana coins on the other.','2 min'),
(5,5,'Finish','Scatter chia seeds and coconut flakes, drizzle honey in a zigzag.','1 min'),
(6,1,'Ferment Batter','Soak rice and urad dal overnight, grind smooth, ferment 8 hours.','8 hrs'),
(6,2,'Make Potato Filling','Boil and mash potatoes, temper with mustard, curry leaves, onion and turmeric.','15 min'),
(6,3,'Spread Dosa','Pour ladle of batter on hot griddle, spread in circles to paper-thin crepe.','2 min'),
(6,4,'Add Filling & Fold','Place potato masala in center, fold dosa into cone or roll.','1 min'),
(6,5,'Serve with Sides','Plate with coconut chutney and hot sambar. Eat immediately.','1 min');
