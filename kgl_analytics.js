// part A Higher order functions - Data Transformation

// 1. create procurement records array
const procurementRecords = [
    {id: 1, dealerName: "Dealer1", productType: "Beans", tonnageInkgs: 2000, costInUgx:1000000, procurementDate: new Date('2023-01-10') },
    {id: 2, dealerName: "Dealer2", productType: "Grain Maize", tonnageInkgs: 1500, costInUgx:750000, procurementDate: new Date('2023-02-15') },
    {id: 3, dealerName: "Dealer3", productType: "Cow peas", tonnageInkgs: 3000, costInUgx:1800000, procurementDate: new Date('2023-03-20') },
    {id: 4, dealerName: "Dealer4", productType: "G-nuts", tonnageInkgs: 1200, costInUgx:840000, procurementDate: new Date('2023-04-05') },
    {id: 5, dealerName: "Dealer5", productType: "Soybeans", tonnageInkgs: 2500, costInUgx:1450000, procurementDate: new Date('2023-05-12') },
    {id: 6, dealerName: "Dealer6", productType: "Beans", tonnageInkgs: 1900, costInUgx:950000, procurementDate: new Date('2023-06-18') }
];
// 2. use .map() to add costPerKg property
const enrichedRecords = procurementRecords.map(record => ({
    ...record,
    costPerKg: record.costInUgx / record.tonnageInkgs
}));
console.log("Enriched Records:", enrichedRecords);

// 3. use .filter() to get records with tonnageInkgs >= 1000
const filteredRecords = enrichedRecords.filter(record => record.tonnageInkgs >= 1000);
console.log("Filtered Records (length = " + filteredRecords.length + "):", filteredRecords);

// 4. Use .reduce() to calculate total
const totals = filteredRecords.reduce(
    (acc, record) => ({
        totalTonnage: acc.totalTonnage + record.tonnageInkgs,
        totalCost: acc.totalCost + record.costInUgx
    }),
    {totalTonnage: 0, totalCost: 0}
);

console.log('Total Tonnage: ${totals.totalTonnage} + totals.totalCost: ${totals.totalCost}');
console.log('Total cost: ${totals.totalCost}');

// Log with template literals
console.log(`Total Tonnage: ${totals.totalTonnage} kgs, Total Cost: UGX ${totals.totalCost}`);

// Part B: Sets for Unique Data Management

// 5. Create getUniqueDealers function
function getUniqueDealers(records) {
    const dealerSet = new Set(records.map(record => record.dealerName));
    return Array.from(uniqueDealers);
}

const uniqueDealers = new Set(records.map(record => record.dealerName));
return Array.from(uniqueDealers);


const uniqueDealerList = getUniqueDealers(procurementRecords);
console.log("Unique Dealers:", uniqueDealerList);

// 6. Create authorizedRoles Set and isAuthorizedForProcurement function
const authorizedRoles = new Set(['Manager', 'Director',]);
function isAuthorizedForProcurement(userRole) {
    return authorizedRoles.has(userRole);
}
console.log('Is Manager authorized? ', isAuthorizedForProcurement('Manager')); 
console.log('Is Clerkauthorized? ', isAuthorizedForProcurement('Clerk')); 

// part C: Maps for Price Managment

// 7. create kg1PriceList Map
const kglPriceList = new Map([
    ['Beans', 5000],
    ['Grain Maize', 4800],
    ['Cow peas', 6000],
    ['G-nuts', 7200],
    ['Soybeans', 5800]
]);

// 8. create calculateTotalPrice function
function calculatesaleTotal(productName, tonnageInkgs) {
    if (!kglPriceList.has(productName)) {
        return "price not found";
    }
    const pricePerKg = kglPriceList.get(productName);
    return pricePerKg * tonnageInkgs;
}
// Test with multiple produce types
console.log("Sale total for Beans (1000 kgs): ", calculatesaleTotal('Beans', 1000));
console.log("sale total for Unkown:", calculatesaleTotal('Unknown', 500));

// 9. Iterate over Map and find highest price
let higestPrice = -Infinity;
for (const [product, price] of kglPriceList) {
    console.log('Product: ${product}, Price per Kg: ${price} UGX');
    if (price > higestPrice) {
        higestPrice = price;
    }
}
console.log('Highest Price in the list:', highestPrice);


