let a = false;

function getName(name) {
  return name;
}

//both conditions have to be satisfied
console.log(a && getName("Papi"));

//one condition has to be true
console.log(a || getName("Givenchie"));

//template literals

let name1 = "John";
let name2 = "Doe";

console.log(name1 + " " + name2);
console.log(`${name1} ${name2}`);

//ternary operator

/*
    condition? a : b
*/
let showItemOne = false;

showItemOne ? console.log("item one") : console.log("item two");

//destructuring

const product = {
  id: 1,
  name: "Apple watch",
  rating: 12,
  description: "product description",
};

// console.log(product.description);

//obj && arr destructuring
const { description } = product;

console.log(description);

//array destructuring

const arr = [1, 2, 3, 5, 56];

// const firstEl = arr[0];

const [firstEl, secondEl, thirdEl] = arr;
console.log(firstEl, secondEl, thirdEl);

//default params - are used in case you dont parse any args in the function call.

function multiply(n1 = 1, n2 = 2) {
  return n1 * n2;
}

console.log(multiply(6));

//spreading

const arr2 = [2, 4, 2, 5, 3];

console.log(...arr2); // prints the numbers

const arr3 = [1, 1, 10];

//combining arrays

const arr32 = [...arr2, ...arr3];

console.log(arr32);

//you can also add numbers to the arrays

const arrAdd = [22, ...arr2, 33, 44, ...arr3, 55];

console.log(arrAdd);

/*
[
  22,  2,  4, 2, 5,
   3, 33, 44, 1, 1,
  10, 55
]

*/

//spreading parameters - you cant manually parse infinite params

function getInfo(a, b, ...c) {
  console.log(a, b, c);
  return;
}

console.log(getInfo(1, 2, 4, 5, 6, 7, 8));

//ES6 - concepts

const personsArr = [
  {
    name: "kim",
    age: 23,
    country: "usa",
  },
  {
    name: "Jane",
    age: 45,
    country: "SA",
  },
  {
    name: "kimmie",
    age: 56,
    country: "usa",
  },
  {
    name: "Micheal",
    age: 35,
    country: "India",
  },
];

let ages = personsArr.map((p) => {
  return p.age;
});

console.log(ages);

let agesWithIndex = personsArr.map((p, i) => {
  return p.age && i;
});

console.log(agesWithIndex);

//FIND returns only the first instance

const getOnlyUSA = personsArr.find((p) => {
  return p.country === "usa";
});

console.log(getOnlyUSA);

//FILTER returns all objects satisfying condition

const getOnlyUSAFilter = personsArr.filter((p) => {
  return p.country === "usa";
});

console.log(getOnlyUSAFilter);

//SOME returns a boolean

let doesUSAExist = personsArr.some((p) => {
  return p.country === "usa";
});

console.log(doesUSAExist);

console.log(personsArr.some((p) => p.age > 60));

//EVERY checks all the objects satisfy a condition.
console.log(personsArr.every((p) => p.age > 20));

//INCLUDES RETURNS TRUE IF ITEM EXISTS
console.log(
  personsArr.includes((p) => {
    return p.age === 56;
  }),
);

//find index

let findIndexOfUSA = personsArr.findIndex((i) => i.country === "SA");

console.log(findIndexOfUSA); //returns 1

//fetching data from an api

async function fetchProducts() {
  try {
    const apiResponse = await fetch("https://dummyjson.com/products", {
      method: "GET",
      cache: "force-cache",
    });

    const result = await apiResponse.json();
    console.log(result);
    return result?.products;
  } catch (error) {
    console.log(error);
  }
} 

console.log(fetchProducts());
