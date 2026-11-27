// Utility for parsing uploaded CSV files and generating downloadable sample CSVs
// Supports Synopsis Schema: Order ID, Date, Product, Category, Segment, Region, Quantity, Price, Discount, Total, Profit, Channel

export function parseCSV(csvText) {
  const lines = csvText.trim().split(/\r\n|\n/);
  if (lines.length < 2) {
    throw new Error("CSV file must contain at least a header and one data row.");
  }

  // Parse header
  const headers = lines[0].split(",").map((h) => h.trim().replace(/^["']|["']$/g, ""));

  const records = [];
  for (let i = 1; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue;

    // Handle comma inside quoted values if needed
    const values = [];
    let inQuotes = false;
    let currentValue = "";

    for (let charIndex = 0; charIndex < line.length; charIndex++) {
      const char = line[charIndex];
      if (char === '"' || char === "'") {
        inQuotes = !inQuotes;
      } else if (char === "," && !inQuotes) {
        values.push(currentValue.trim());
        currentValue = "";
      } else {
        currentValue += char;
      }
    }
    values.push(currentValue.trim());

    // Map to object
    const rowObj = {};
    headers.forEach((h, index) => {
      rowObj[h] = values[index] !== undefined ? values[index] : "";
    });

    const units = Number(rowObj.units || rowObj.Units_Sold || rowObj.Quantity || rowObj.quantity || 1);
    const price = Number(rowObj.price || rowObj.Unit_Price || rowObj.Price || 100);
    const total = Number(
      rowObj.total ||
      rowObj.Total_Sales ||
      rowObj.Sales ||
      rowObj.Revenue ||
      units * price
    );
    const profit = Number(
      rowObj.profit ||
      rowObj.Profit ||
      (total * 0.28).toFixed(2)
    );

    // Normalize keys matching the synopsis specification
    const record = {
      id: rowObj.id || rowObj.Transaction_ID || rowObj.Order_ID || `TXN-UP${1000 + i}`,
      date: rowObj.date || rowObj.Order_Date || rowObj.Date || new Date().toISOString().split("T")[0],
      product: rowObj.product || rowObj.Product_Name || rowObj.Product || "Uploaded Item",
      category: rowObj.category || rowObj.Category || "General",
      segment: rowObj.segment || rowObj.Customer_Segment || rowObj.Segment || "Consumer",
      region: rowObj.region || rowObj.Region || "Central Zone",
      units: units,
      price: price,
      discount: rowObj.discount || rowObj.Discount || "8%",
      total: total,
      profit: profit,
      channel: rowObj.channel || rowObj.Channel || "File Import",
      rating: Number(rowObj.rating || rowObj.Rating || (4.2 + (i % 8) * 0.1).toFixed(1)),
      feedback: rowObj.feedback || rowObj.Feedback || (units > 10 ? "Highly recommended, great quality" : "Satisfied with product performance"),
    };

    records.push(record);
  }

  return records;
}

export function exportToCSV(records, filename = "historical_sales_dataset.csv") {
  const headers = ["id", "date", "product", "category", "segment", "region", "units", "price", "discount", "total", "profit", "channel", "rating", "feedback"];
  const rows = records.map((r) => [
    `"${r.id}"`,
    `"${r.date}"`,
    `"${r.product.replace(/"/g, '""')}"`,
    `"${r.category}"`,
    `"${r.segment || 'Consumer'}"`,
    `"${r.region}"`,
    r.units,
    r.price,
    `"${r.discount || '8%'}"`,
    r.total,
    r.profit || (r.total * 0.28).toFixed(2),
    `"${r.channel}"`,
    r.rating || 4.5,
    `"${(r.feedback || 'Good quality').replace(/"/g, '""')}"`,
  ]);

  const csvContent = [headers.join(","), ...rows.map((row) => row.join(","))].join("\n");
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.setAttribute("href", url);
  link.setAttribute("download", filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
