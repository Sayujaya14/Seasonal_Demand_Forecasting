# Inventory Management Dashboard System

A comprehensive full-stack inventory management system with real-time analytics, demand forecasting, and interactive dashboards for managing computer hardware inventory (CPU, RAM, Storage, MotherBoard, VideoCard).

## 📋 Table of Contents

- [Project Overview](#project-overview)
- [Architecture](#architecture)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Frontend (React Application)](#frontend-react-application)
- [Backend (FastAPI Application)](#backend-fastapi-application)
- [Data Flow](#data-flow)
- [Setup Instructions](#setup-instructions)
- [Running the Application](#running-the-application)
- [API Endpoints](#api-endpoints)
- [Features](#features)
- [Components Explained](#components-explained)

---

## 🎯 Project Overview

This is a full-stack inventory management system that provides:

- **Real-time Inventory Analytics**: Track fulfillment rates, stock-out rates, and inventory turnover
- **Demand Forecasting**: ML-powered predictions for future inventory needs
- **Category-wise Analysis**: Detailed insights for CPU, RAM, Storage, MotherBoard, and VideoCard
- **Interactive Dashboards**: Visual charts and graphs for data visualization
- **Warehouse Management**: Filter and analyze data by warehouse location
- **Date Range Filtering**: Analyze inventory trends over custom time periods

---

## 🏗️ Architecture

The system follows a **client-server architecture**:

```
┌─────────────────┐         HTTP/REST API         ┌──────────────────┐
│                 │◄─────────────────────────────►│                  │
│  React Frontend │                                │  FastAPI        │
│  (my-app)        │                                │  Backend         │
│                 │                                │  (WebAppBackend) │
└─────────────────┘                                └──────────────────┘
                                                           │
                                                           ▼
                                                  ┌──────────────────┐
                                                  │  SQLite Databases │
                                                  │  (DB/)            │
                                                  └──────────────────┘
                                                           │
                                                           ▼
                                                  ┌──────────────────┐
                                                  │  Excel Data      │
                                                  │  (Data.xlsx)     │
                                                  └──────────────────┘
```

### Data Flow:

1. **Frontend** sends HTTP requests to **Backend API** (port 8000)
2. **Backend** processes requests, queries databases, and performs calculations
3. **Backend** returns JSON responses with processed data
4. **Frontend** renders data in interactive charts and tables

---

## 💻 Technology Stack

### Frontend
- **React 19.0.0** - UI framework
- **Material-UI (MUI) v6** - Component library
- **React Router v7** - Navigation
- **Recharts** - Chart visualization
- **Chart.js** - Additional charting
- **Axios** - HTTP client
- **date-fns** - Date manipulation

### Backend
- **FastAPI** - Web framework
- **Python 3.12** - Programming language
- **SQLAlchemy 2.0** - ORM and database management
- **Pandas** - Data processing
- **NumPy** - Numerical computations
- **SQLite** - Database storage
- **scikit-learn** - Machine learning models
- **Uvicorn** - ASGI server

---

## 📁 Project Structure

```
Sprint_Project/
│
├── my-app/                          # React Frontend Application
│   ├── src/
│   │   ├── App.js                   # Main app component with routing
│   │   ├── index.js                 # Entry point
│   │   ├── components/
│   │   │   ├── Sidebar.js           # Navigation sidebar
│   │   │   └── Sidebar.css          # Sidebar styles
│   │   └── pages/
│   │       ├── LoginPage.js         # Authentication page
│   │       ├── Dashboard1.js        # Inventory Dashboard
│   │       ├── Dashboard2.js         # Category Dashboard
│   │       ├── Dashboard3.js        # CPU Dashboard
│   │       ├── Dashboard4.js        # MotherBoard Dashboard
│   │       ├── Dashboard5.js        # RAM Dashboard
│   │       ├── Dashboard6.js        # Storage Dashboard
│   │       └── Dashboard7.js         # VideoCard Dashboard
│   ├── package.json                 # Frontend dependencies
│   └── public/                      # Static files
│
└── WebAppBackend/                   # Python Backend Application
    ├── Server/
    │   ├── app.py                   # FastAPI application & routes
    │   └── function.py              # API endpoint handlers
    │
    ├── Dashboard_INFO/              # Business logic modules
    │   ├── Inventory_details.py     # Inventory metrics calculations
    │   ├── Category_page.py         # Category analytics
    │   ├── CPU.py                   # CPU-specific data processing
    │   ├── RAM.py                   # RAM-specific data processing
    │   ├── Storage.py               # Storage-specific data processing
    │   ├── MotherBoard.py           # MotherBoard-specific data processing
    │   └── VideoCard.py             # VideoCard-specific data processing
    │
    ├── DataTraining/                 # ML & Data Processing
    │   ├── storage.py               # Database operations (SQLite)
    │   ├── training.py              # Model training pipeline
    │   ├── datapreprocessing.py     # Data preprocessing
    │   ├── detection.py             # Anomaly detection
    │   ├── training_pipelines.py    # Training pipelines
    │   ├── models.py                # ML model definitions
    │   └── functions.py             # Utility functions
    │
    ├── DB/                          # SQLite Databases
    │   ├── CPU_Data.db             # Historical CPU order data
    │   ├── CPU_Forecast.db         # CPU demand forecasts
    │   ├── RAM_Data.db             # Historical RAM order data
    │   ├── RAM_Forecast.db         # RAM demand forecasts
    │   ├── Storage_Data.db         # Historical Storage order data
    │   ├── Storage_Forecast.db      # Storage demand forecasts
    │   ├── MotherBoard_Data.db      # Historical MotherBoard order data
    │   ├── MotherBoard_Forecast.db  # MotherBoard demand forecasts
    │   ├── VideoCard_Data.db        # Historical VideoCard order data
    │   └── VideoCard_Forecast.db    # VideoCard demand forecasts
    │
    ├── Models/                      # Trained ML Models
    │   ├── CPU.pkl                  # CPU forecasting model
    │   ├── RAM.pkl                  # RAM forecasting model
    │   ├── Storage.pkl              # Storage forecasting model
    │   ├── MotherBoard.pkl          # MotherBoard forecasting model
    │   └── VideoCard.pkl            # VideoCard forecasting model
    │
    ├── Data.xlsx                    # Source data file (Excel)
    ├── requirements.txt              # Python dependencies
    └── run_backend.sh               # Backend startup script
```

---

## 🖥️ Frontend (React Application)

### Overview
The frontend is a React Single Page Application (SPA) that provides an interactive user interface for viewing inventory analytics and forecasts.

### Key Components

#### 1. **App.js** - Main Application Router
- Sets up React Router for navigation
- Defines all routes:
  - `/LoginPage` - Authentication
  - `/InventoryDashboard` - Main inventory overview
  - `/Category` - Category analytics
  - `/CPU`, `/RAM`, `/Storage`, `/MotherBoard`, `/VideoCard` - Category-specific dashboards
- Manages sidebar visibility (hidden on login page)

#### 2. **Sidebar.js** - Navigation Component
- Provides navigation menu
- Highlights active route
- Hidden on login page

#### 3. **LoginPage.js** - Authentication
- Simple username/password authentication
- Credentials stored in environment variables (`REACT_APP_USERNAME`, `REACT_APP_PASSWORD`)
- Redirects to Inventory Dashboard on successful login

#### 4. **Dashboard1.js** - Inventory Dashboard
**Features:**
- **Filters**: Date range picker and warehouse multi-select
- **Key Metrics**:
  - Customer Fulfillment Rate (with trend indicators)
  - Stock Out Rate (with trend indicators)
  - Inventory Turnover Rate (with trend indicators)
- **Charts**:
  - Bar Chart: Shipping status (Shipped/Pending/Cancelled) by warehouse
  - Donut Chart: Inventory distribution across categories
  - Circular Progress: Actual vs Predicted sales percentage
- **Data Source**: `/inventory` API endpoint

#### 5. **Dashboard2.js** - Category Dashboard
**Features:**
- **Filters**: Date range and warehouse selection
- **Tabs**: Shipped, Pending, Cancelled status views
- **Metrics per Tab**:
  - Total rate for selected status
  - Category with least orders
  - Category with most orders
- **Charts**:
  - Bar Chart: Profit distribution across categories
  - Table: Top selling products
- **Data Source**: `/category` API endpoint

#### 6. **Dashboard3-7.js** - Category-Specific Dashboards
Each dashboard (CPU, RAM, Storage, MotherBoard, VideoCard) provides:
- **Date Range Filter**: Select time period for analysis
- **Line Chart**: Stock vs Predicted demand over time
- **Data Table**: Top 5 selling products with specifications
- **Data Source**: Respective API endpoints (`/cpu`, `/ram`, `/storage`, `/motherboard`, `/videocard`)

### Frontend Data Flow

```
User Interaction (Filter Change)
    ↓
useEffect Hook Triggers
    ↓
Axios POST Request to Backend
    ↓
Backend Processes & Returns JSON
    ↓
State Update (setState)
    ↓
Component Re-renders with New Data
    ↓
Charts & Tables Update
```

---

## ⚙️ Backend (FastAPI Application)

### Overview
The backend is a FastAPI REST API server that processes inventory data, performs calculations, and serves analytics to the frontend.

### Key Components

#### 1. **Server/app.py** - FastAPI Application
**Main Responsibilities:**
- Defines all API endpoints
- Handles CORS (Cross-Origin Resource Sharing) for frontend access
- Validates request data using Pydantic models
- Routes requests to appropriate handlers

**Endpoints:**
- `GET /` - Root endpoint (health check)
- `POST /inventory` - Inventory dashboard data
- `POST /category` - Category analytics data
- `POST /cpu` - CPU-specific data
- `POST /ram` - RAM-specific data
- `POST /storage` - Storage-specific data
- `POST /motherboard` - MotherBoard-specific data
- `POST /videocard` - VideoCard-specific data

#### 2. **Server/function.py** - API Handlers
**Classes:**
- `Category_page` - Handles category analytics requests
- `Inventory_details_page` - Handles inventory dashboard requests
- `CPU_details_page` - Handles CPU dashboard requests
- `RAM_details_page` - Handles RAM dashboard requests
- `Storage_details_page` - Handles Storage dashboard requests
- `MotherBoard_details_page` - Handles MotherBoard dashboard requests
- `VideoCard_details_page` - Handles VideoCard dashboard requests

**Each handler:**
- Receives parameters (date range, warehouse, etc.)
- Instantiates appropriate business logic class
- Calls methods to process data
- Returns JSON response

#### 3. **Dashboard_INFO/** - Business Logic Layer

##### **Inventory_details.py**
Calculates inventory metrics:
- `customer_fullfillment()` - Fulfillment rate (Previous vs Present)
- `inventory_distribution()` - Distribution across categories
- `inventory_turnover_ratio()` - Turnover ratio calculation
- `shipping_status()` - Status breakdown by warehouse
- `stock_out_rate()` - Stock-out rate calculation

##### **Category_page.py**
Category analytics:
- `infoBar()` - Shipment rates and category statistics
- `profit_distribution()` - Profit by category
- `product_details()` - Top selling products

##### **CPU.py, RAM.py, Storage.py, MotherBoard.py, VideoCard.py**
Category-specific processing:
- `{Category}_table()` - Top 5 selling products with specifications
- `forecast_data()` - Retrieves historical data and forecasts from SQLite databases

#### 4. **DataTraining/storage.py** - Database Operations
**Functions:**
- `Table_obj` - Creates and manages SQLite databases
- `retrieve_data()` - Queries SQLite databases with date filtering

**Database Structure:**
- Each category has two databases:
  - `{Category}_Data.db` - Historical order data
  - `{Category}_Forecast.db` - ML-generated forecasts
- Tables contain: `OrderDate` (Date) and `OrderItemQty` (Integer)

#### 5. **DataTraining/training.py** - ML Training Pipeline
**Process:**
1. Loads data from `Data.xlsx`
2. Preprocesses data by category
3. Trains ML models for each category
4. Generates forecasts
5. Stores forecasts in SQLite databases

**Models Used:**
- ARIMA/ARIMAX for time series forecasting
- Models saved as `.pkl` files in `Models/` directory

---

## 🔄 Data Flow

### Complete Request Flow:

```
1. User opens frontend (http://localhost:3000)
   ↓
2. User logs in with credentials
   ↓
3. User navigates to a dashboard (e.g., Inventory Dashboard)
   ↓
4. User selects date range and/or warehouse filters
   ↓
5. Frontend sends POST request to backend:
   POST http://localhost:8000/inventory
   Body: { StartDate: "...", EndDate: "...", Warehouse: [...] }
   ↓
6. Backend receives request in app.py
   ↓
7. app.py calls function.py handler
   ↓
8. Handler instantiates Inventory_details class
   ↓
9. Inventory_details reads Data.xlsx
   ↓
10. Performs calculations (filtering, aggregations, metrics)
   ↓
11. Returns JSON response:
    {
      customer_fullfillment: { Previous: X, Present: Y },
      inventory_distribution: { CPU: 100, RAM: 50, ... },
      inventory_turnover_ratio: { Previous: X, Present: Y },
      shipping_status: { Warehouse1: { Shipped: X, Pending: Y, ... }, ... },
      stock_out_rate: { Previous: X, Present: Y }
    }
   ↓
12. Frontend receives response
   ↓
13. Updates React state
   ↓
14. Components re-render with new data
   ↓
15. Charts and tables display updated information
```

### Forecast Data Flow:

```
1. User opens category dashboard (e.g., CPU Dashboard)
   ↓
2. User selects date range
   ↓
3. Frontend sends POST request:
   POST http://localhost:8000/cpu
   Body: { StartDate: "...", EndDate: "..." }
   ↓
4. Backend calls CPU_details_page handler
   ↓
5. Handler calls CPU_page.forecast_data()
   ↓
6. forecast_data() calls retrieve_data() twice:
   - retrieve_data(path="DB", category="CPU", tablename="Data", ...)
   - retrieve_data(path="DB", category="CPU", tablename="Forecast", ...)
   ↓
7. retrieve_data() queries SQLite databases:
   - CPU_Data.db (historical data)
   - CPU_Forecast.db (forecast data)
   ↓
8. Returns combined JSON:
   {
     date: [...],
     stock: [...],      // from Data.db
     demand: [...]      // from Forecast.db
   }
   ↓
9. Frontend displays Line Chart comparing stock vs predicted demand
```

---

## 🚀 Setup Instructions

### Prerequisites
- **Node.js** (v20 or higher) and npm
- **Python** 3.12 or higher
- **pip** (Python package manager)

### Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd my-app
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create environment file** (optional, for custom credentials):
   Create `.env` file in `my-app/` directory:
   ```
   REACT_APP_USERNAME=your_username
   REACT_APP_PASSWORD=your_password
   ```

4. **Start development server:**
   ```bash
   npm start
   ```
   Frontend will run on `http://localhost:3000`

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd WebAppBackend
   ```

2. **Create virtual environment** (recommended):
   ```bash
   python3 -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

4. **Verify Data.xlsx exists:**
   Ensure `Data.xlsx` is in the `WebAppBackend/` directory with a sheet named `data_set`

5. **Start backend server:**
   ```bash
   # Option 1: Using the script
   ./run_backend.sh
   
   # Option 2: Using uvicorn directly
   python3 -m uvicorn Server.app:app --host 0.0.0.0 --port 8000 --reload
   
   # Option 3: From Server directory
   cd Server
   python3 app.py
   ```
   Backend will run on `http://localhost:8000`

---

## 🏃 Running the Application

### Step 1: Start Backend
```bash
cd WebAppBackend
python3 -m uvicorn Server.app:app --host 0.0.0.0 --port 8000 --reload
```

You should see:
```
INFO:     Uvicorn running on http://0.0.0.0:8000
INFO:     Application startup complete.
```

### Step 2: Start Frontend
```bash
cd my-app
npm start
```

You should see:
```
Compiled successfully!
You can now view my-app in the browser.
  Local:            http://localhost:3000
```

### Step 3: Access Application
1. Open browser: `http://localhost:3000`
2. Login with credentials (from `.env` or default)
3. Navigate through dashboards using the sidebar

---

## 📡 API Endpoints

### Base URL: `http://localhost:8000`

#### 1. **GET /** - Health Check
- **Description**: Root endpoint
- **Response**: `{"message": "Welcome to Backend System"}`

#### 2. **POST /inventory** - Inventory Dashboard Data
- **Description**: Returns inventory metrics and analytics
- **Request Body**:
  ```json
  {
    "StartDate": "Mon Jan 01 2024",  // Optional
    "EndDate": "Mon Dec 31 2024",    // Optional
    "Warehouse": ["Southlake Texas", "San Francisco"]  // Optional array
  }
  ```
- **Response**:
  ```json
  {
    "customer_fullfillment": {
      "Previous": 65.5,
      "Present": 72.3
    },
    "inventory_distribution": {
      "CPU": 150,
      "RAM": 120,
      "Storage": 200,
      ...
    },
    "inventory_turnover_ratio": {
      "Previous": 3.2,
      "Present": 3.5
    },
    "shipping_status": {
      "Southlake Texas": {
        "Shipped": 100,
        "Pending": 30,
        "Canceled": 5
      },
      ...
    },
    "stock_out_rate": {
      "Previous": 15.2,
      "Present": 18.5
    }
  }
  ```

#### 3. **POST /category** - Category Analytics
- **Description**: Returns category-wise analytics
- **Request Body**:
  ```json
  {
    "Status": "Shipped",  // "Shipped", "Pending", or "Cancelled"
    "StartDate": "Mon Jan 01 2024",
    "EndDate": "Mon Dec 31 2024",
    "Warehouse": "Southlake Texas"
  }
  ```
- **Response**:
  ```json
  {
    "infobar": {
      "shipment_rate": 75.5,
      "prev_shipment_rate": 70.2,
      "most_in_category": "Storage",
      "least_in_category": "RAM"
    },
    "profit_distribution": {
      "CPU": 50000,
      "RAM": 30000,
      "Storage": 60000,
      ...
    },
    "product_details": [
      {
        "ProductName": "Product A",
        "Speed": "3.5 GHz",
        "Cores": 8
      },
      ...
    ]
  }
  ```

#### 4. **POST /cpu** - CPU Dashboard Data
- **Description**: Returns CPU-specific data and forecasts
- **Request Body**:
  ```json
  {
    "StartDate": "Mon Jan 01 2024",
    "EndDate": "Mon Dec 31 2024"
  }
  ```
- **Response**:
  ```json
  {
    "CPU_table": [
      {
        "ProductName": "Intel Xeon E5-2699",
        "Speed": "2.3 GHz",
        "Cores": "18"
      },
      ...
    ],
    "forecast": {
      "date": ["2024-01", "2024-02", ...],
      "stock": [100, 120, 90, ...],
      "demand": [110, 115, 95, ...]
    }
  }
  ```

#### 5. **POST /ram** - RAM Dashboard Data
- Similar structure to `/cpu`
- Returns RAM-specific product table and forecasts

#### 6. **POST /storage** - Storage Dashboard Data
- Similar structure to `/cpu`
- Returns Storage-specific product table and forecasts

#### 7. **POST /motherboard** - MotherBoard Dashboard Data
- Similar structure to `/cpu`
- Returns MotherBoard-specific product table and forecasts

#### 8. **POST /videocard** - VideoCard Dashboard Data
- Similar structure to `/cpu`
- Returns VideoCard-specific product table and forecasts

---

## ✨ Features

### 1. **Inventory Dashboard (Dashboard1)**
- **Real-time Metrics**:
  - Customer Fulfillment Rate with trend indicators (↑/↓)
  - Stock Out Rate with trend indicators
  - Inventory Turnover Ratio with trend indicators
- **Visualizations**:
  - Bar Chart: Shipping status by warehouse
  - Donut Chart: Inventory distribution across categories
  - Circular Progress: Actual vs Predicted sales
- **Filtering**:
  - Date range selection
  - Multi-warehouse selection

### 2. **Category Dashboard (Dashboard2)**
- **Status Tabs**: Shipped, Pending, Cancelled
- **Metrics per Status**:
  - Total rate for selected status
  - Category with most orders
  - Category with least orders
- **Visualizations**:
  - Bar Chart: Profit distribution
  - Table: Top selling products

### 3. **Category-Specific Dashboards (Dashboard3-7)**
Each category dashboard provides:
- **Forecast Visualization**: Line chart comparing stock vs predicted demand
- **Top Products Table**: Top 5 selling products with specifications
- **Date Range Filtering**: Analyze trends over time

### 4. **Authentication**
- Simple login system
- Credentials stored in environment variables
- Session-based navigation

### 5. **Responsive Design**
- Material-UI components for consistent styling
- Responsive charts and tables
- Mobile-friendly layout

---

## 🔧 Components Explained

### Frontend Components

#### **App.js**
- Main application component
- Sets up React Router
- Manages route definitions
- Controls sidebar visibility

#### **Sidebar.js**
- Navigation menu component
- Highlights active route
- Conditionally renders based on current path

#### **LoginPage.js**
- Authentication form
- Validates credentials against environment variables
- Redirects to dashboard on success

#### **Dashboard1.js** - Inventory Dashboard
**State Management:**
- `selectedOptions` - Selected warehouses
- `dateRange` - Selected date range
- `fulfillmentRate`, `stockOutRate`, `turnoverRate` - Metrics
- `chartData` - Shipping status data
- `donutData` - Inventory distribution data

**Key Functions:**
- `fetchData()` - Sends POST request to `/inventory` endpoint
- Updates state when filters change
- Renders multiple charts and metrics

#### **Dashboard2.js** - Category Dashboard
**State Management:**
- `dateRange` - Selected date range
- `selectedWarehouse` - Selected warehouse
- `activeTab` - Current tab (Shipped/Pending/Cancelled)

**Components:**
- `TabbedContainer` - Tab navigation with metrics
- `ProfitChart` - Bar chart for profit distribution
- `ProductDetails` - Table of top products

#### **Dashboard3-7.js** - Category Dashboards
**State Management:**
- `dateRange` - Selected date range
- `responseData` - API response data

**Features:**
- Line chart for stock vs demand comparison
- Data table for top products
- Date range filtering

### Backend Components

#### **Server/app.py**
**FastAPI Application:**
- Creates FastAPI instance
- Configures CORS middleware
- Defines all API routes
- Validates request bodies using Pydantic models

**Route Handlers:**
- Each route handler receives request body
- Calls appropriate function handler
- Returns JSON response

#### **Server/function.py**
**Handler Classes:**
Each handler class follows this pattern:
1. `__init__()` - Initializes with empty parameters
2. `set_params()` - Sets parameters from request
3. `send_data()` - Processes data and returns JSON

**Data Processing:**
- Instantiates business logic classes
- Calls methods to calculate metrics
- Combines results into JSON response

#### **Dashboard_INFO/Inventory_details.py**
**Class: Inventory_details**

**Methods:**
1. **`customer_fullfillment()`**
   - Filters data by date range and warehouse
   - Calculates fulfillment rate: (Shipped orders / Total orders) × 100
   - Compares with previous period

2. **`inventory_distribution()`**
   - Groups orders by category
   - Counts orders per category
   - Returns distribution dictionary

3. **`inventory_turnover_ratio()`**
   - Calculates: Total Cost / Total Quantity
   - Compares with previous period

4. **`shipping_status()`**
   - Groups by warehouse
   - Counts orders by status (Shipped/Pending/Canceled)
   - Returns nested dictionary

5. **`stock_out_rate()`**
   - Identifies stock-outs: OrderItemQuantity > TotalItemQuantity
   - Calculates percentage
   - Compares with previous period

#### **Dashboard_INFO/Category_page.py**
**Class: Category_page**

**Methods:**
1. **`infoBar()`**
   - Calculates shipment rate for selected status
   - Finds most/least ordered categories
   - Compares with previous period

2. **`profit_distribution()`**
   - Filters by status and date range
   - Sums profit by category
   - Returns profit dictionary

3. **`product_details()`**
   - Filters top products
   - Extracts product specifications
   - Returns top 5 products

#### **Dashboard_INFO/CPU.py, RAM.py, etc.**
**Class: {Category}_page**

**Methods:**
1. **`{Category}_table()`**
   - Filters data by category and date range
   - Extracts product specifications (Speed, Cores, Type, etc.)
   - Groups by product name and specifications
   - Returns top 5 products

2. **`forecast_data()`**
   - Retrieves historical data from `{Category}_Data.db`
   - Retrieves forecasts from `{Category}_Forecast.db`
   - Combines into date, stock, demand arrays
   - Returns JSON for chart visualization

#### **DataTraining/storage.py**
**Class: Table_obj**
- Creates SQLite database for a category
- Defines table schema (OrderDate, OrderItemQty)
- Provides `add_data()` method to insert data

**Function: retrieve_data()**
- Connects to SQLite database
- Reflects table structure
- Queries data with optional date filtering
- Returns JSON array of records

**SQLAlchemy 2.0 Compatibility:**
- Uses `MetaData()` without `bind` parameter
- Uses `select()` for queries
- Uses `session.execute()` instead of `session.query()`

#### **DataTraining/training.py**
**Function: Model_training()**
1. Loads data from `Data.xlsx`
2. Preprocesses data by category
3. Trains ML models for each category
4. Generates forecasts
5. Stores forecasts in SQLite databases

**Process:**
- Groups data by OrderDate
- Trains time series models (ARIMA/ARIMAX)
- Generates future predictions
- Saves models as `.pkl` files
- Stores forecasts in `{Category}_Forecast.db`

---

## 📊 Data Models

### Excel Data Structure (Data.xlsx)
**Sheet: `data_set`**
- `OrderDate` - Date of order
- `CategoryName` - Product category (CPU, RAM, etc.)
- `ProductName` - Product name
- `ProductDescription` - Product specifications
- `WarehouseName` - Warehouse location
- `Status` - Order status (Shipped, Pending, Canceled)
- `OrderItemQuantity` - Quantity ordered
- `TotalItemQuantity` - Total available quantity
- `ProductListPrice` - Product price
- `Profit` - Profit per order

### SQLite Database Structure
**Tables:**
- `OrderDate` (Date, Primary Key)
- `OrderItemQty` (Integer)

**Databases:**
- `{Category}_Data.db` - Historical aggregated data
- `{Category}_Forecast.db` - ML-generated forecasts

---

## 🔐 Environment Variables

### Frontend (.env in my-app/)
```
REACT_APP_USERNAME=your_username
REACT_APP_PASSWORD=your_password
```

### Backend
No environment variables required (uses default configuration)

---

## 🐛 Troubleshooting

### Common Issues

1. **Backend can't find Data.xlsx**
   - Ensure `Data.xlsx` is in `WebAppBackend/` root directory
   - Check file permissions

2. **Import errors in backend**
   - Ensure you're running from `WebAppBackend/` directory
   - Check that all dependencies are installed: `pip install -r requirements.txt`

3. **CORS errors**
   - Backend CORS is configured to allow all origins (`*`)
   - If issues persist, check browser console for specific errors

4. **Database errors**
   - Ensure SQLite databases exist in `DB/` directory
   - Run training pipeline to generate forecasts if needed

5. **Port already in use**
   - Backend: Change port in `app.py` or use `--port 8001`
   - Frontend: React will prompt to use different port

---

## 📝 Notes

- The backend must be running before the frontend can fetch data
- Date formats: Backend expects date strings in format returned by JavaScript's `toDateString()`
- Warehouse names must match exactly (case-sensitive)
- ML models need to be trained before forecast data is available
- The system uses SQLite for simplicity - can be upgraded to PostgreSQL/MySQL for production

---

## 🚀 Future Enhancements

- User authentication with JWT tokens
- Real-time data updates with WebSockets
- Export functionality (PDF, Excel)
- Advanced filtering options
- User role management
- Email notifications for low stock
- Integration with external inventory systems

---

## 📄 License

This project is for educational/demonstration purposes.

---

## 👥 Contributors

- Project developed for inventory management and analytics

---

## 📞 Support

For issues or questions, please check:
1. Backend logs in terminal
2. Browser console for frontend errors
3. Network tab for API request/response details

---

**Last Updated**: 2024
**Version**: 1.0.0

