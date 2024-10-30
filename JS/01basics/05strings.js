const id = "krishna"
const repoCount = 50

// // console.log(name + repoCount + " Value");

// console.log(`Hello my name is ${id} and my repo count is ${repoCount}`);

const gameName = new String('cricket19')

// console.log(gameName[0]);
// console.log(gameName.__proto__);


// console.log(gameName.length)
// console.log(gameName.toUpperCase());
// console.log(gameName.charAt(2));
// console.log(gameName.indexOf('t'));

// const newString = gameName.substring(0, 4)
// console.log(newString);

const anotherString = gameName.slice(-8, 4)
// console.log(anotherString);

const newStringOne = "   krishna    "
// console.log(newStringOne);
// console.log(newStringOne.trim());

const url = "https://krishna.com/krishna%pandey"

// console.log(url.replace('%', '-'))

// console.log(url.includes('noob'))

const splitString = "krishna-rajeev-suman-pandey"
// console.log(splitString.split('-'));


// // ---- IMPORTANT METHODS YOU HAVEN'T USED YET ----

// toLowerCase / toUpperCase (normalization)
// let newname = "KrishnaPandey";
// console.log(newname.toLowerCase());
// console.log(newname.toUpperCase());

// startsWith / endsWith (validation, routing, checks)
console.log(url.startsWith("https"));
console.log(url.endsWith("pandey"));

// replaceAll (cleanup, sanitization)
const messyString = "krishna krishna krishna";
console.log(messyString.replaceAll("krishna", "user"));

const mess2="hello,i,am,don,i,am,good"
console.log(mess2.replaceAll("i,am","we,are"))