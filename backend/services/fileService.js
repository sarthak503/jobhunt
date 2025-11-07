import XLSX from "xlsx";
import fs from "fs";

export async function parseFile(filePath) {
  const workbook = XLSX.readFile(filePath); // Works in ESM with this import
  const sheet = workbook.Sheets[workbook.SheetNames[0]];
  const rows = XLSX.utils.sheet_to_json(sheet);

  // cleanup temporary file only if it's in uploads/ folder
  if (filePath.includes("uploads")) fs.unlinkSync(filePath);

  return rows.map(r => ({
    name: r.Name || r.name || "",
    email: r.Email || r.email || "",
    title: r.Title || r.title || "",
    company: r.Company || r.company || ""
  }));
}
