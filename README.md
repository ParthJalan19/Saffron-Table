# Saffron Table - Luxury Fine Dining Restaurant Website

Saffron Table is a premium, modern Indian fine dining restaurant website featuring a dark luxury editorial layout, smooth GSAP parallax animations, responsive layouts, and an Express.js backend with MongoDB database storage.

Developed as a state-of-the-art web application showcase.

---

## 🌟 Key Features

1. **Luxury Visual Theme**: Built using a premium color palette (Charcoal Black, Gold, Wine Red, and Cream) with Playfair Display & Cormorant Garamond typography.
2. **Smooth Parallax & Reveals**: Custom preloader screen, custom cursor, smooth header animations, and GSAP/ScrollTrigger entry animations.
3. **Interactive Menu**: Multi-category filter tab navigation (Starters, Soups, Indian, Italian, Chinese, Desserts, Drinks) and keyup query live search.
4. **Interactive Gallery**: Masonry card layout with an advanced custom Lightbox modal featuring keyboard controls (arrow keys and Escape).
5. **Robust Reservations Form**: Dynamic date pickers restricting historic booking blocks, form validation, and transactional AJAX handlers connecting to a database.
6. **Express API Server**: Security-hardened endpoint routing featuring Helmet head configurations, rate limit blocks, and JSON data writes.
7. **Graceful Database Fallback**: Built-in automatic storage fallback to a local JSON file if MongoDB Atlas connection parameters are offline or undefined.

---

## 🛠️ Tech Stack

- **Frontend**: HTML5, CSS3 (variables, grid, flexbox), Vanilla JavaScript
- **Animations**: GSAP (GreenSock Animation Platform) + ScrollTrigger
- **Backend**: Node.js & Express.js
- **Database**: MongoDB Atlas via Mongoose ODM
- **Security**: Helmet, Express Rate Limit, Input Sanitization

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) installed locally (v16.0.0 or higher recommended)
- MongoDB running locally or a MongoDB Atlas connection string (optional - falls back to local JSON files if undefined)

### Installation

1. Clone or extract the project files into your workspace directory.
2. Open your terminal in the workspace folder and install npm dependencies:
   ```bash
   npm install
   ```

### Configuration

Create a `.env` file in the root directory (or copy from `.env.example`).
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.example.mongodb.net/saffron_table?retryWrites=true&w=majority
```
*Note: If `MONGODB_URI` is left blank, the application will automatically fall back to logging submissions inside a local file at `backend/data/mock_db.json` so you can test it immediately without database configuration.*

### Running the Server

- To start the server in production mode:
  ```bash
  npm start
  ```
- To run with hot-reloading (requires nodemon):
  ```bash
  npm run dev
  ```

Once running, navigate to **`http://localhost:5000`** in your browser.

---

## 📂 Project Architecture

```
Saffron-Table/
├── backend/
│   ├── config/
│   │      db.js                    # Database connection logic
│   ├── controllers/
│   │      reservationController.js # Table booking handlers
│   │      contactController.js     # Form message handlers
│   │      newsletterController.js  # Newsletter subscription handlers
│   │      eventController.js       # Event inquiry handlers
│   ├── middleware/
│   │      errorHandler.js          # Global Express error filter
│   ├── models/
│   │      Reservation.js           # Mongoose reservation model
│   │      Contact.js               # Mongoose contact model
│   │      Newsletter.js            # Mongoose newsletter model
│   │      EventInquiry.js          # Mongoose event inquiry model
│   ├── routes/
│   │      reservationRoutes.js     # Booking API routers
│   │      contactRoutes.js         # Contact API routers
│   │      newsletterRoutes.js      # Subscriber API routers
│   │      eventRoutes.js           # Banquet inquiry API routers
│   ├── utils/
│   │      dbFallback.js            # Local JSON database simulation
│   └── server.js                   # Node Express entrypoint
├── public/                         # Static files serving folder
│   ├── assets/
│   │   ├── css/
│   │   │      variables.css        # Core style design tokens
│   │   │      style.css            # Layout structural styles
│   │   │      responsive.css       # Mobile/Tablet display queries
│   │   │      animations.css       # Keyframes & transitions
│   │   ├── js/
│   │   │      main.js              # General scripts & UI handlers
│   │   │      gsap.js              # Scroll reveals & parallax
│   │   │      reservation.js       # Form validation & AJAX modals
│   │   │      contact.js           # Contact AJAX logic
│   │   │      gallery.js           # Masonry filters & Lightbox
│   │   │      menu.js              # Live menu searching
│   │   ├── images/                 # AI & high-res image visual resources
│   │   └── icons/                  # SVG minimal icon sets
│   ├── index.html                  # Homepage
│   ├── about.html                  # About Us
│   ├── menu.html                   # Food Menu
│   ├── gallery.html                # Visual Showcase
│   ├── reservation.html            # Booking Form
│   ├── events.html                 # Private Parties
│   ├── our-story.html              # Timeline & Heritage
│   ├── contact.html                # Hours & Map
│   ├── privacy-policy.html         # Policy details
│   ├── terms.html                  # Reservation guidelines
│   ├── robots.txt                  # Search engine directives
│   └── sitemap.xml                 # SEO index map
├── .env                            # Active environment file
├── package.json                    # Project configuration
└── README.md                       # Instruction Manual
```
