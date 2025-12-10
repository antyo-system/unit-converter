import express from "express";
import bodyParser from "body-parser";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

// ===== CONFIGURATION =====
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));
app.use(bodyParser.urlencoded({ extended: true }));

// ===== HOME PAGE =====
app.get("/", (req, res) => {
  res.redirect("/length");
});

// ===== LENGTH CONVERTER =====
app.get("/length", (req, res) => {
  res.render("length", { result: null });
});

app.post("/length", (req, res) => {
  const { value, from, to } = req.body;
  const convertedValue = convertLength(Number(value), from, to);
  const result = `${value} ${from} = ${convertedValue.toFixed(2)} ${to}`;
  res.render("length", { result });
});

function convertLength(value, from, to) {
  const factors = {
    mm: 0.001,
    cm: 0.01,
    m: 1,
    km: 1000,
    in: 0.0254,
    ft: 0.3048,
    yd: 0.9144,
    mi: 1609.34,
  };
  if (!factors[from] || !factors[to]) return "Invalid units";
  return (value * factors[from]) / factors[to];
}

// ===== WEIGHT CONVERTER =====
app.get("/weight", (req, res) => {
  res.render("weight", { result: null });
});

app.post("/weight", (req, res) => {
  const { value, from, to } = req.body;
  const convertedValue = convertWeight(Number(value), from, to);
  const result = `${value} ${from} = ${convertedValue.toFixed(2)} ${to}`;
  res.render("weight", { result });
});

function convertWeight(value, from, to) {
  const factors = {
    mg: 0.001,
    g: 1,
    kg: 1000,
    oz: 28.3495,
    lb: 453.592,
  };
  if (!factors[from] || !factors[to]) return "Invalid units";
  return (value * factors[from]) / factors[to];
}

// ===== TEMPERATURE CONVERTER =====
app.get("/temperature", (req, res) => {
  res.render("temperature", { result: null });
});

app.post("/temperature", (req, res) => {
  const { value, from, to } = req.body;
  const convertedValue = convertTemperature(Number(value), from, to);
  const result = `${value}°${from.toUpperCase()} = ${convertedValue.toFixed(2)}°${to.toUpperCase()}`;
  res.render("temperature", { result });
});

function convertTemperature(value, from, to) {
  from = from.toLowerCase();
  to = to.toLowerCase();

  if (from === to) return value;

  if (from === "c" && to === "f") return (value * 9) / 5 + 32;
  if (from === "c" && to === "k") return value + 273.15;
  if (from === "f" && to === "c") return ((value - 32) * 5) / 9;
  if (from === "f" && to === "k") return ((value - 32) * 5) / 9 + 273.15;
  if (from === "k" && to === "c") return value - 273.15;
  if (from === "k" && to === "f") return ((value - 273.15) * 9) / 5 + 32;

  return "Invalid units";
}

// ===== START SERVER =====
app.listen(PORT, () => {
  console.log(`🌐 Server running on http://localhost:${PORT}`);
});
