# Fuel QR Registration System - Documentation

A professional university project for a Fuel Distribution Network, featuring a Node.js REST API, MongoDB integration, and a Bootstrap 5 frontend with jQuery AJAX.

---

## 1. Project Folder Structure
```text
/Akindu QR System
├── config/
│   └── db.js            # MongoDB connection configuration
├── controllers/
│   └── vehicleController.js # API business logic (12 functions)
├── models/
│   └── Vehicle.js        # Mongoose schema for vehicle records
├── public/              # Frontend files (static)
│   ├── css/
│   │   └── style.css    # Custom premium styling
│   ├── js/
│   │   └── app.js       # jQuery, AJAX, and UI logic
│   └── index.html       # Main dashboard UI
├── routes/
│   └── vehicleRoutes.js  # REST API route definitions
├── .env                 # Environment variables (Database URI)
├── package.json         # Project dependencies and scripts
└── server.js            # Main entry point for Express server
```

---

## 2. Setup Guide (Step-by-Step)

### Prerequisites
- [Node.js](https://nodejs.org/) installed.
- [Postman](https://www.postman.com/) (Optional, for API testing).

### Installation Steps
1. **Extract/Navigate** to the project folder: `e:/Akindu QR System`.
2. **Install Dependencies**:
   ```bash
   npm install
   ```
3. **Configure Environment**:
   The `.env` file is already created with your MongoDB connection string.
4. **Run the Project**:
   - To start normally: `npm start`
   - To start in development mode: `npm run dev`
5. **Access the App**:
   Open your browser and go to: `http://localhost:5000`

---

## 3. How to Add a New Service/API Endpoint
1. **Model**: If you need new data, update `models/Vehicle.js`.
2. **Controller**: Add a new function in `controllers/vehicleController.js`.
3. **Route**: Define a new path in `routes/vehicleRoutes.js` and link it to the controller function.
4. **Frontend**: Add a button or form in `index.html` and write a new `$.ajax()` call in `public/js/app.js`.

---

## 4. API Testing Examples (Postman)

### 1. Register a Vehicle
- **Method**: `POST`
- **URL**: `http://localhost:5000/api/vehicles`
- **Body (JSON)**:
  ```json
  {
    "RegNo": "CAS-9988",
    "FirstName": "Nimal",
    "LastName": "Silva",
    "Email": "nimal@gmail.com",
    "NearestStation": "Kandy Fuel",
    "FuelType": "Petrol",
    "OwnerNIC": "987654321V",
    "VehicleModel": "Honda Fit",
    "QRCode": "CAS9988QR"
  }
  ```

### 2. Find by Registration Number
- **Method**: `GET`
- **URL**: `http://localhost:5000/api/vehicles/reg/CAS-9988`

---

## 5. Viva Explanation & Questions

### 5.1 Key jQuery Usages in this Project:
1. **DOM Ready (`$(document).ready`)**: Used to initialize the application and load initial data.
2. **AJAX (`$.ajax`, `$.get`)**: Used for asynchronous communication with the backend without refreshing the page.
3. **Event Delegation (`.on('click', '.btn-edit', ...)`)**: Used to handle clicks on buttons that are dynamically generated in the table.
4. **Form Handling (`e.preventDefault()`)**: Used to capture form data and process it via JavaScript rather than a traditional page reload.
5. **CSS Manipulation (`.addClass()`, `.css()`)**: Used to create interactive UI effects like navbar shadow on scroll.

### 5.2 Common Viva Questions:
- **Q: What is REST API?**
  - A: Representational State Transfer. It is a set of rules for building web services that use HTTP methods (GET, POST, PUT, DELETE) to interact with data.
- **Q: Why use Mongoose?**
  - A: It provides a schema-based solution to model application data and includes built-in validation.
- **Q: What is the benefit of AJAX?**
  - A: It allows the web page to update parts of its content asynchronously by exchanging data with a server behind the scenes. This provides a smoother user experience.

---

## 6. Common Errors & Fixes
- **Error: `MongooseServerSelectionError`**: Check if your IP address is whitelisted in MongoDB Atlas or if the connection string is correct.
- **Error: `EADDRINUSE`**: Another process is using port 5000. Stop it or change the `PORT` in `.env`.
- **Error: Validation failed**: Ensure all required fields (RegNo, Email, etc.) are sent in the JSON body.
