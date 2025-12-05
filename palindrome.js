/* let str = 'gomsi';

let reversed = '';

for(let i=str.length-1; i>=0; i--){
    reversed = reversed + (str[i]);
}
if(str === reversed){
    console.log('Palindrome baby');

} else{
    console.log('Not Palindrome🥲');
}
 */

/*  //beautiful palindrome code
function isPalindrome(str) {
    let left = 0;
    let right = str.length - 1;

    while (left < right) {
        if (str[left] !== str[right]) {
            return false;
        }

        left++;
        right--;
    }

    return true;
}

console.log(isPalindrome("racecar"));
console.log(isPalindrome("madam"));
console.log(isPalindrome("Gomsi"));

*/

/*
 let arr1 = [100, 200, 300, 400];
let arr2 = [100, 200, 300, 500];

console.log(JSON.stringify(arr1) === JSON.stringify(arr2)); 

 for(let i=0; i<arr1.length; i++){
    if(arr1[i] === arr2[i]) {
        console.log(true);
    } else{
        console.log(false);
    }
}
console.log(null == undefined); 
*/

/* let numbers = [1,2,4,8];
numbers[3]; // access the value at the particular index
numbers[4] = 16; //assigns a value at the particular index
numbers.push(32); //push value at the end of the array
console.log(numbers);

let lastNumbers = numbers.pop(); // pop out the last value at the end of the array

numbers.unshift(0); // put values at the start of the array
console.log(numbers);

let firstNumber = numbers.shift();//removes the first value from the start of the array

console.log(numbers);
console.log(firstNumber);
console.log(lastNumbers);

numbers.splice(4, 1); //remove items from the array at the particular index (the first value says which index u want to remove and the second value says how many index u want to remove, if the second value is unspecified then the values removed are all from the index to the end) here we specified that we want to remove the 4th index and only 1 value should be removed

console.log(numbers); */





/* let list = [
  { text: "milk", cost: 4, need: false },
  { text: "eggs", cost: 10, need: true },
  { text: "butter", cost: 5, need: false},
  { text: "bread", cost: 3, need: true },
  { text: "mayo", cost: 12, need: true },
];

let html = "";
let total = 0;

/* for (let i = 0; i < list.length; i++) {
    let item = list[i];
    if(item.need){
        html += `<li>${item.text}</li>`;
        total += item.cost
    }
} */
/*
let index = 0;
let item;


while(item = list[index++]){
    if(item = list[index++]){
        html += `<li>${item.text}</li>`;
        total += item.cost
    }
    //item = list[index++];
}


document.getElementById("list").innerHTML = html;
document.getElementById("cost").innerHTML = `$${total}`; */




/* let list = [
  { text: "milk", cost: 4, need: false },
  { text: "eggs", cost: 10, need: true },
  { text: "butter", cost: 5, need: false},
  { text: "bread", cost: 3, need: true },
  { text: "mayo", cost: 12, need: true },
];

let html = "";
let total = 0;
 */

// list.forEach(function(item, index, array));
/* list.forEach(({text, cost, need}) => {
    if(need){
        html += `<li>${text}</li>`;
        total += cost;
    }
})  *///iterate over the array for each item and perform something if needed

/* for(let [index, {text, cost, need}] of list.entries()){
    if(need){
        html += `<li>${index} ${text}</li>`;
        total += cost;
    }
}

document.getElementById("list").innerHTML = html;
document.getElementById("cost").innerHTML = `$${total}`; */

/* let list = [
    "bread",
    "milk",
    "eggs",
    "butter",
    "mayo",
];
 let list2 = [
  { text: "milk", cost: 4, need: false },
  { text: "eggs", cost: 10, need: true },
  { text: "butter", cost: 5, need: false},
  { text: "bread", cost: 3, need: true },
  { text: "mayo", cost: 12, need: true },
];

list2.sort((a, b) => { 
    //we can sort decending or accending order of the data for example array inside an object

    if(a.cost === b.cost) return 0;

    if(a.cost < b.cost) return 1;

    return -1;
});

let html = "";

list2.forEach(({text, cost}) => {
    html += `<li>${text} ${cost}</li>`;
})

document.getElementById("list").innerHTML = html; */


/* let list = [
    "mayo",
    "bread",
    "milk",
    "eggs",
    "butter",
    "mayo",
    { text: "bread", cost: 3}
];

console.log(list.indexOf('mayo', 1)); //if the value exists more then once then it will display the index at position it comes first and if u want to, then u can specify from where would u like the search to begin. for example the search would now begin from index 1 and then it will log the index of the first occurence of the value 

console.log(list.lastIndexOf('mayo')); // begins the search from the back

console.log(list.indexOf({text: "bread", cost: 3})); //since objects are reference, this gives -1. for objects its best to use findIndex method or find

console.log(list.findIndex((item) => {
    return item.text === 'bread';
})); */

/* let list = [
  { text: "milk", cost: 4, need: false },
  { text: "eggs", cost: 10, need: true },
  { text: "butter", cost: 5, need: false},
  { text: "bread", cost: 3, need: true },
  { text: "mayo", cost: 12, need: true },
];

let numbers = [5, 9, 23, 53, 97, 1]


let item = list.find((element) => element.cost < 5); //first value
let even = numbers.find(value => value % 2 === 0 ); //
console.log(item);
console.log(even);

console.log(numbers.includes(23));
console.log(list.some(item => item.need));

console.log(numbers.every(n => n%2!==0)); */

/* let odd = [1,3,5,7,9];
let even = [2,4,6,8,10];
let letters = ['a', 'b', 'c', 'd', 'e'];

let numbers = odd.concat(even, letters); //join

console.log(odd);
console.log(even);
console.log(letters);
console.log(numbers);

 */
/* const fruits = ["Banana", "Orange", "Apple", "Mango", "Kiwi"];
console.log(fruits.copyWithin(2, 0, 2));
 */
// Create an Array
/* const fruits = ["Banana", "Orange", "Apple", "Mango"];

// Create an Iterator
const list = fruits.entries();

// List the Entries
let text = "";
for (let x of list) {
  text += x + "<br>";
}

console.log(text); */

/* const fruits = ["Banana", "Orange", "Apple", "Mango"];

// List the Keys
let text = "";
for (let x of Object.entries(fruits)) {
  text += x + "<br>";
}

console.log(text); */
/* let btn = document.querySelector('button');
let p = document.querySelector('p');
let inp = document.querySelector('input');
let ages = [50,20,30,10,15,2,23,26,32,39,34,12,18,42,];
function fu(age) {
    return age > Number(inp.value);
}
btn.addEventListener('click', fun);
function fun() {
    p.innerHTML = ages.filter(fu)
} */

let myObj = { "name":"John", "age":31, "city":"New York" };
let str = JSON.stringify(myObj);
localStorage.setItem('item', str);

let text = localStorage.getItem('item')
let ob= JSON.parse(text);
console.log(ob.name)