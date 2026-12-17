/**
 * HY STORE Google Sheets starter.
 * Run setupStoreSheets() once, then deploy as a Web App.
 * Set access to anyone with the link so the storefront can read the JSON feed.
 */
const STORE_TABS = {
  Products: ["id","title","category","price","oldPrice","badgeOff","ribbon","customerFavorite","rating","reviewCount","image","description","whatsInside","active","sortOrder"],
  Categories: ["id","name","description","image","active","sortOrder"],
  Home: ["key","value","image","active"],
  Help: ["question","answer","active","sortOrder"],
  Orders: ["orderId","date","customerName","phone","items","total","status","trackingNumber"],
  Settings: ["key","value"]
};

function setupStoreSheets() {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  Object.entries(STORE_TABS).forEach(([tabName, headers]) => {
    let sheet = book.getSheetByName(tabName);
    if (!sheet) sheet = book.insertSheet(tabName);
    if (sheet.getLastRow() === 0) {
      sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
      sheet.setFrozenRows(1);
      sheet.getRange(1, 1, 1, headers.length).setFontWeight("bold").setBackground("#fce8e8");
      sheet.autoResizeColumns(1, headers.length);
    }
  });
  seedIfEmpty_(book.getSheetByName("Categories"), [
    ["cat-1","Magic Frames","Personalized photo gifts","","TRUE",1],
    ["cat-2","Gift Hampers","Curated gifts for every occasion","","TRUE",2],
    ["cat-3","Keepsakes","Engraved keepsakes","","TRUE",3]
  ]);
  seedIfEmpty_(book.getSheetByName("Products"), [
    ["demo-1","Demo LED Photo Frame","Magic Frames",2499,2999,"Rs. 500 OFF!","BEST SELLER","FALSE",4.8,0,"https://placehold.co/600x600?text=Add+product+image","Replace this demo description with your product details","Photo frame; USB cable; Gift card","TRUE",1],
    ["demo-2","Demo Gift Hamper","Gift Hampers",4799,5499,"Rs. 700 OFF!","","FALSE",4.7,0,"https://placehold.co/600x600?text=Add+product+image","Replace this demo description with your hamper details","Gift box; Greeting card","TRUE",2]
  ]);
  seedIfEmpty_(book.getSheetByName("Home"), [
    ["headline","Your custom gifts, made special","","TRUE"],
    ["promo","Add your current offer here","","TRUE"]
  ]);
  seedIfEmpty_(book.getSheetByName("Help"), [
    ["How do I place an order?","Choose a product and contact us to confirm your order.","TRUE",1],
    ["How can I track my order?","Use the order tracking number shared after purchase.","TRUE",2]
  ]);
  seedIfEmpty_(book.getSheetByName("Settings"), [["storeName","HY STORE"],["currency","PKR"],["whatsapp",""]]);
}

function seedIfEmpty_(sheet, rows) {
  if (sheet.getLastRow() < 2) sheet.getRange(2, 1, rows.length, rows[0].length).setValues(rows);
}

function doGet() {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  const result = {};
  ["Products","Categories","Home","Help"].forEach(name => {
    const sheet = book.getSheetByName(name);
    if (!sheet || sheet.getLastRow() < 2) { result[name.toLowerCase()] = []; return; }
    const values = sheet.getDataRange().getDisplayValues();
    const headers = values.shift();
    result[name.toLowerCase()] = values.filter(row => row.some(String)).map(row =>
      Object.fromEntries(headers.map((header, index) => [header, row[index]]))
    ).filter(row => String(row.active ?? "TRUE").toUpperCase() !== "FALSE");
  });
  return ContentService.createTextOutput(JSON.stringify(result)).setMimeType(ContentService.MimeType.JSON);
}
