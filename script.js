// use of random numbers
var random1=Math.floor(Math.random()*6)-1
var random2=Math.round(Math.random()*6)-1
var random3=Math.ceil(Math.random()*6)-1
console.log(random1);
console.log(random2);
console.log(random3);

// use of charAt
var name="saad"
console.log(name.charAt(0))
console.log(name.charAt(1))
console.log(name.charAt(2))
console.log(name.charAt(3))

// use of index of
var names=["saad","ubaid","mohib"]
console.log(names.indexOf("saad"));

// use of tofixed and changing string into number
var num1=1000
var num2=Number(prompt("Enter a number that you want to divide by 1000"))
var divide=num1/num2
console.log(divide.toFixed(2));



