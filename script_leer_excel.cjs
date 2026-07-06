const XLSX = require('xlsx');

function leer(filePath) {
  console.log(`\n--- Leyendo ${filePath} ---`);
  try {
    const workbook = XLSX.readFile(filePath);
    const sheetName = workbook.SheetNames[0];
    const sheet = workbook.Sheets[sheetName];
    const data = XLSX.utils.sheet_to_json(sheet, { header: 1 });
    console.log("Columnas:", data[0]);
    console.log("Primera fila:", data[1]);
  } catch (e) {
    console.log("Error:", e.message);
  }
}

leer('c:/Users/Angel/Desktop/SWIPRE-MED/REPORTES DATA/PRECIOS/PRECIO.xlsx');
leer('c:/Users/Angel/Desktop/SWIPRE-MED/REPORTES DATA/PRECIOS/PRECIOP.xlsx');
