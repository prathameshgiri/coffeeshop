# ☕ Espresso Emporium — Coffee Shop Management System

A comprehensive, fully functional, and beautifully designed dual-panel web application built for a modern coffee shop. This project includes a stunning customer-facing frontend with a complete ordering experience and a robust backend administrative dashboard for tracking sales, managing inventory, editing the menu, and viewing analytics.

> **Designed & Developed by:** Prathamesh Giri  
> **Developed for:** Shubhangi Gavndagave (College Project)

---

## 🌟 Key Features

### 🛒 Customer Interface (Port 3000)
- **Modern UI/UX:** Glassmorphism styling, CSS animations, and scroll-triggered transitions.
- **Dynamic Menu & Cart:** Full menu loading from the API, sortable by categories, with an interactive side-drawer Cart system using `localStorage`.
- **Checkout Flow:** Interactive multi-step order checkout with dynamic tip and tax calculation.
- **Table Reservations:** Visual table selection interface with capacity validation.
- **Support & Content:** Loyalty program tracker, Blog page, Gallery, and interactive Contact form directly hooked to the admin panel.

### 🔐 Admin Dashboard (Port 4000)
- **Secure Access:** JWT-based authenticated login (`admin` / `admin123`).
- **Real-Time Analytics:** Visual reporting via `Chart.js` (Revenue trends, Category breakdowns).
- **Order Management:** Live order tracking, status updating (Pending, Preparing, Ready, Completed).
- **CRUD Capabilities:** Add, edit, or delete items exactly as they appear in the live customer menu, inventory, and staff rosters.
- **Inventory Tracking:** Visual stock level indication with "Low Stock" alerts.
- **Customer Messages:** Direct dashboard for replying to website contact inquiries.

---

## 🛠️ Technology Stack

- **Frontend:** HTML5, CSS3 (Vanilla), JavaScript (Vanilla, ES6+).
- **Backend:** Node.js, Express.js.
- **Authentication:** JSON Web Tokens (JWT).
- **Data Persistence:** JSON File-based storage (No complex database setup required).
- **Data Visualization:** Chart.js integration.

---

## 📁 File Structure

```text
coffee-shop/
├── public/                 # Customer Facing Website Files
│   ├── css/                # Styles (style.css, animations.css, responsive.css)
│   ├── js/                 # Client Logic (main.js, cart.js, api.js)
│   ├── index.html          # Homepage
│   ├── order.html          # Online Ordering Page
│   └── ...                 # Other customer pages
├── admin/                  # Admin Dashboard Files
│   ├── css/admin.css       # Specific admin panel styling
│   ├── js/admin.js         # API and dashboard logic
│   ├── index.html          # Secure Login Gate
│   ├── dashboard.html      # Main Control Panel
│   └── ...                 # Other management pages
├── server/                 # Node.js Backend Server
│   ├── data/               # .json files acting as the database
│   ├── middleware/         # Security and auth middleware
│   ├── server.js           # The Customer API Server
│   └── admin-server.js     # The Admin SECURE API Server
├── package.json            # Project dependencies and startup scripts
└── README.md               # Project documentation
```

---

## 🚀 How to Run the Application

This application handles both a regular customer website and an isolated admin panel simultaneously.

### 1. Requirements
- Install **Node.js**: [Download Here](https://nodejs.org/) (Version 14+ recommended)
- A terminal/command prompt.

### 2. Setup
Open your terminal. Ensure your working directory is inside the `coffee-shop` folder.

```bash
# Navigate to the correct directory (if not already there)
cd "path/to/Coffee Shop Management System/coffee-shop"

# Install all the required packages (Express, Cors, JWT, Concurrently)
npm install
```

### 3. Start the Servers
We have configured a command that safely starts both servers at once.

```bash
# Start both customer and admin servers simultaneously
npm start
```

### 4. Access the Project
Once you see the green `✓ Customer site running` and `✓ Admin panel running` messages in the terminal:

- **🌍 Customer Website:** Open `http://localhost:3000`
- **🛡️ Admin Panel:** Open `http://localhost:4000`

---

## 🔑 Admin Login Credentials

To access the management panel, use the following default credentials at `http://localhost:4000`:
- **Username:** `admin`
- **Password:** `admin123`

*(You can change standard shop settings directly within the Settings tab of the Dashboard).*

---

### End Note
This system provides a full start-to-finish workflow demonstrating clear separation of concerns between client/server architecture while ensuring a premium visual presentation suitable for an advanced college project.
