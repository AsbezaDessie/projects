let billAmount = parseFloat(67); 
let tipPercentage = parseFloat(5); 
let numPeople = parseInt(2); 
console.log("Bill Split Calculator");
let result = billAmount + (billAmount * tipPercentage / 100);
result = Number(result.toFixed(6));
let perPerson = result/numPeople;
console.log(result); 
console.log(perPerson);

