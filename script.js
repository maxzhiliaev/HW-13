const user = {
    hobby: "guitar",
    premium: true
}

user.mood = "happy"
user.hobby = 'skydiving'
user.premium = false
const keys = Object.keys(user)
for (let key of keys) {
  console.log(`${key}: ${user[key]}`);
}


function countProps(user) {
    return Object.keys(user).length
}

console.log(countProps(user))
// console.log(user)

///

const employees = {
    James: 2,
    Dave: 3,
    John: 5
}
function findBestEmployee(employees) {
     let maxTasks = 0;
     let bestEmployee = "";

  for (let name in employees) {
    if (employees[name] > maxTasks) {
      maxTasks = employees[name];
      bestEmployee = name;
    }
  }
  return bestEmployee;
}

console.log(findBestEmployee(employees))

///
const salaries = {
     James: 2000,
    Dave: 3000,
    John: 5000
}
function countTotalSalary(salaries) {
  let total = 0;
  for (let salary of Object.values(salaries)) {
    total += salary;
  }
  return total;

}
console.log(countTotalSalary(salaries))

///
const cars = [
  { brand: "BMW", model: "X5", price: 35000, year: 2018 },
  { brand: "Audi", model: "A6", price: 28000, year: 2017 },
  { brand: "Tesla", model: "Model 3", price: 42000, year: 2020 },
  { brand: "Toyota", model: "Camry", price: 24000, year: 2019 },
];
function getAllPropValues(arr, prop) {
  const result = [];
  for (let obj of arr) {
    if (obj[prop] !== undefined) {
      result.push(obj[prop]);
    }
  }

  return result;
}
console.log(getAllPropValues(cars, "brand")); 
console.log(getAllPropValues(cars, "model")); 
console.log(getAllPropValues(cars, "price"));
console.log(getAllPropValues(cars, "year"));

///

const products = [
  { name: "Apple", price: 1300, quantity: 4 },
  { name: "Orange", price: 2700, quantity: 3 },
  { name: "Ogurez", price: 400, quantity: 7 },
];

function calculateTotalPrice(allProdcuts, productName) {
    for (let product of allProdcuts) {
        if (product.name === productName) {
            return product.price * product.quantity
        }   
    }
}
console.log(calculateTotalPrice(products, "Apple"))
console.log(calculateTotalPrice(products, "Orange"))
console.log(calculateTotalPrice(products, "Ogurez"))