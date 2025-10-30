// Create callback functions for Higher-Order Functions:
const logEachValue = (array) => {
  return array.forEach((arr, index) => console.log(`Value: ${arr}, index: ${index}.`))
 };

 logEachValue(["a","b","c"]);

const makePeopleHappy = (people) => {
  return people.forEach((person) => person.isHappy = true);
};

console.log(makePeopleHappy([
  { name: "Alice", isHappy: false },
  { name: "Bob", isHappy: false }
]));

const getEvenNumbers = (numbers) => {
  return numbers.filter((num) => num % 2 === 0); 
};

const doubleEveryNumber = (numbers) => {
  return numbers.map((num) => num * 2);
};

const convertToBooleans = (change) => {
  return change.map(Boolean);
 };

 console.log(convertToBooleans([0, 1, "", "hello", null]))

// Create your own Higher Order Functions:
const myForEach = (array, callback) => { 
  for (item of array) {
    callback(item);
  }
};

myForEach(['Alice', 'Bob', 'Charlie', 'Debbie'], (name) => name * 2);

const myMap = (array, transform) => {
  const newArr = [];
  for (item in array) {
    newArr.push(transform(array[item]))
  }
  return newArr;
 };

const myFilter = (array, test) => {
  const newArr = [];
  for (let item = 0; item < array.length; item++) {
    if (test(array[item])) {
      newArr.push(array[item]);    
    }
  }
  return newArr;
 };

const myFind = (array, test) => {
  for (i in array) {
    if (test(array[i])) {
      return array[i];
    }
  }
 };

// Use Array.sort() and provide the correct callback sorting function:
module.exports = {
  logEachValue,
  makePeopleHappy,
  getEvenNumbers,
  doubleEveryNumber,
  convertToBooleans,
  myForEach,
  myMap,
  myFind,
  myFilter,
};
