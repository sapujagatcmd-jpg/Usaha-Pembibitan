// Menyalin library Excel (SheetJS) ke folder www supaya aplikasi jalan tanpa internet.
const fs = require("fs");
const path = require("path");
const src = path.join(__dirname, "..", "node_modules", "xlsx", "dist", "xlsx.full.min.js");
const dst = path.join(__dirname, "..", "www", "xlsx.full.min.js");
if (!fs.existsSync(src)) {
  console.error("File xlsx tidak ditemukan. Jalankan dulu: npm install");
  process.exit(1);
}
fs.copyFileSync(src, dst);
console.log("OK: xlsx.full.min.js disalin ke www/");
