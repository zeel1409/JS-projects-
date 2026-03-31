const monthname = document.getElementById("month"); 
const dayname = document.getElementById("day");
const dateNum = document.getElementById("date");
const year = document.getElementById("year");

const date = new Date();
// console.log(date);

const month = date.getMonth();
monthname.innerText = date.toLocaleString("hi-IN", {month: "long"});

const day = date.getDay();
dayname.innerText = date.toLocaleString("hi-IN", {weekday: "long"});

dateNum.innerText = date.getDate();

year.innerText = date.getFullYear();





