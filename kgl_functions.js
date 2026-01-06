// part A: Function implementation

// 1. calculateprocurementCost Function
function calculateprocurementCost(tonnageInkg, pricePerKg) {
    if (typeof tonnageInKg !== 'number' || typeof pricePerKg !== 'number' || tonnageInKg <= 0 || pricePerKg <= 0) {
        return "invalid input";
    }
    return tonnageInKg * pricePerKg;
}
// 2. validateBuyerName arrow function
const validateBuyerName = (buyerName) => {
    return buyerName.length >= 2 && buyerName !=="";
};
// 3. checkUser Authorization function
function checkUserAuthorization(role){
switch (role) {
    case 'Manager':
        return 'procurement_and_sales';
    case 'Sales Agent':
        return'sales_only';
    case'Director':
        return 'view_aggregation';
    default:
        return 'unauthorized';
}
}



// part B: object creation and manipulation

// 4. createSalesRecord function
function createSalesRecord(productName, tonnage, buyerName,buyerName, amountPaid) {
    return {
        id: Math.floor(1000 + Math.random() * 9000),
        productName: productName,
        tonnage: tonnage,
        buyerName: buyerName,
        amountPaid: amountPaid,
        saleDate: new Date(),
        isCredited: false
    };
}
// 5. create a sales record object and manipulate it
const salesRecord = createSalesRecord('Mango', 500, 'John Doe', 2500);
salesRecord.Maganjo = "maganjo";
SalesRecord.isCredited = true;
SalesRecord["dueDate"] = new Date(new Date().setDate(new Date().getDate() + 30));

// Get all property names
const keys = Object.keys(salesRecord);
console.log(keys); 
// 6...in loop to log properties
for (let prop in salesRecord) {
    console.log('property: [${prop}], value: ${salesRecord[prop]}]');
}

// 7. Daily procurement tonnages
let weeklyTonnage = [1200, 1500, 980, 2000, 1100, 1800, 1300];

let totalTonnage = 0;
for (let i = 0; i < weeklyTonnage.length; i++) {
    totalTonnage += weeklyTonnage[i];
}
let averageDailyTonnage = totalTonnage / weeklyTonnage.length;
console.log('Total weekly tonnage: ${totalTonnage} kg');
console.log('Average daily tonnage: ${averageDailyTonnage}');

// 8. Sales records with for ....of loop
function createSalesRecord() {
    return {
        amount: Math.floor(Math.random() * 1000),
        isCreditSales: Math.random() > 0.5
    };
}
let salesRecords = Array(5).fill().map(createSalesRecord);
let creditSalecount = 0;

for (let record of salesRecords) {
    if (!record.isCreditSales) continue;
    creditSalecount++;
}

console.log('Total credit sales: ${creditSalecount}');

// 9. stock check with for loop and break
let inventory = [
    {name: 'Beans', tonnage: 500},
    {name: 'Maize', tonnage: 0},
    {name: 'G-nuts', tonnage: 300}
];

for (let i = 0; i < inventory.length; i++) {
    if (inventory[i].tonnage === 0) {
        console.log('Manager Alert: ${inventory[i].name} is out of stock');
        break;
    }
}
