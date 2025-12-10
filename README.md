# 🌐 Unit Converter Web App

A simple web-based **Unit Converter** built with **Node.js**, **Express**, and **EJS**.  
This app allows users to convert between different measurement units — including **Length**, **Weight**, and **Temperature** — directly from the browser.

---

## ✨ Features

✅ Convert between **Length**, **Weight**, and **Temperature**  
✅ Clean and responsive UI (HTML + CSS + EJS templating)  
✅ Input validation for invalid units  
✅ Server-side calculation (no database required)  
✅ Modular, beginner-friendly Express setup  

---

## 🧠 Supported Units

| Category | Units |
|-----------|--------|
| **Length** | millimeter (mm), centimeter (cm), meter (m), kilometer (km), inch (in), foot (ft), yard (yd), mile (mi) |
| **Weight** | milligram (mg), gram (g), kilogram (kg), ounce (oz), pound (lb) |
| **Temperature** | Celsius (°C), Fahrenheit (°F), Kelvin (K) |

---

## ⚙️ Tech Stack

- [Node.js](https://nodejs.org)
- [Express.js](https://expressjs.com)
- [EJS](https://ejs.co)
- [Body-Parser](https://www.npmjs.com/package/body-parser)

---

## 📁 Project Structure

unit-converter/
├── server.js
├── package.json
├── package-lock.json
├── public/
│ └── style.css
└── views/
├── length.ejs
├── weight.ejs
└── temperature.ejs

yaml
Salin kode

---

## 🚀 How to Run Locally

### 1️⃣ Clone this repository
```bash
git clone https://github.com/antyo-system/unit-converter.git
cd unit-converter
2️⃣ Install dependencies
bash
Salin kode
npm install
3️⃣ Start the server
bash
Salin kode
npm start
4️⃣ Open in browser
Navigate to http://localhost:3000

🧩 Example Usage
➕ Length Conversion
Input:

makefile
Salin kode
value: 10
from: m
to: cm
Output:

yaml
Salin kode
10 m = 1000 cm
⚖️ Weight Conversion
Input:

makefile
Salin kode
value: 2
from: kg
to: lb
Output:

Salin kode
2 kg = 4.41 lb
🌡️ Temperature Conversion
Input:

makefile
Salin kode
value: 100
from: C
to: F
Output:

r
Salin kode
100°C = 212°F
🧑‍💻 Author
Antyo System
🚀 GitHub | 🌍 antyo.systems

📜 License
This project is licensed under the MIT License — feel free to use, modify, and distribute.
https://roadmap.sh/projects/unit-converter