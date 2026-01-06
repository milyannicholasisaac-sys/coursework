// part A: Variable Declaration and Type checking

// 1. Decare Variables
let companyName = "Karibu Groceries LTD";
const minimumTonnage = 1000;
const isoperational = true;
let managerName; // declared but not assigned
const closedBranches = null;

// 2. Type checking
console.log(typeof companyName); // string
console.log(typeof minimumTonnage); // number
console.log(typeof isoperational); // boolean
console.log(typeof managerName); // undefined
console.log(typeof closedBranches); // object

// Part B: String manipulation and Validation

// 4. Declare and process dealerNameInput
let dealerNameInput = " james BOND ";

//clean the name
let cleanDealerName = dealerNameInput.trim(); // remove whitespace
CleanDealerName = cleanDealerName.toLowerCase().split('').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join('');

// Log result
console.log('cleaned Dealer Name: ${cleanedDealerName}');

// 5. Validation check
if (cleanDealerName.length >= 2 && cleanDealerName !== "") {
    console.log("valid dealer name");
} else {
    console.log("Invalid dealer name");
}

// part C: Conditional logic and Business Rules

// 7. Declare procurement variables
let userRole ='Sales Agent';
let procurementTonnage = 1500;
let produceType = 'Beans';
let costInUgx = 50000;

// 8. Business rules
if (userRole === "Sales Agent") {
    console.log("Error: Sales agent not allowed to record produce entry.");
} else {
    // Rule 2
    if (procurementTonnage < 1000) {
        console.log("procument record invalid: tonnage < 1000kg.");
    } else {
        // Rule 3
        let costDigits = costInUgx.toString().length;
        if (costDigits <5) {
            console.log("procurement record invalid: cost < 5 digits.");
        } else {
            // Combined check
            let isvalid = procurementTonnage >= 1000 && costDigit >= 5;
            if (isvalid) {
                console.log("procuremrnt record invalid");
            } else {
                console.log("procurement record invalid");
            }
        }
    }
}

// Part D: Arrays and produre Managgement

// create an array named kglproduce
let kglproduce = ['Beans', 'Grain Maize', 'Cow peas', 'G-nuts', 'Soybeans'];
console.log("Initial kglproduce:", kglproduce);

// perform operations on kglproduce
kglproduce.push("Green peas"); // Adds "Green peas" to the end
kglproduce.shift();           //  Removes the first item
let hasGnuts = kglproduce.includes("G-nuts"); // checks if "G-nuts" exists
console.log("Does 'G-nuts' exists", hasGnuts);
console.log("Final kglproduce array:", kglproduce);
console.log("Array length:", kglproduce.length);

// create branch2produce and merge arrays
let branch2produce = ['Maize','Beans'];
let allproduce = kglproduce.concat(branch2produce);
console.log("merge allproduce array:", allproduce);
  