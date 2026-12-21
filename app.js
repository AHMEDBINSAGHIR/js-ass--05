//1
var arr = [[], [], []];

document.write(arr);

//2
var matrix = [
    [0, 1, 2, 3],
    [1, 0, 1, 2],
    [2, 1, 0, 1]
];

for (var i = 0; i < matrix.length; i++) {
    document.write(matrix[i] + "<br>");
}

//3
for (var i = 1; i <= 10; i++) {

    document.write(i + "<br>");

}

//4
var tableNumber = +prompt("Enter a number to show its multiplication table");

var tableLength = +prompt("Enter length of multiplication table");

document.write("<h2>Multiplication Table of " + tableNumber + "</h2>");

document.write("Length: " + tableLength + "<br><br>");

for (var i = 1; i <= tableLength; i++) {

    document.write(
        tableNumber + " x " + i + " = " + (tableNumber * i) + "<br>"
    );


}

//5
var fruits = ["apple", "banana", "mango", "orange", "strawberry"];

for (var i = 0; i < fruits.length; i++) {

    document.write(fruits[i] + "<br>");

}


//6
document.write("<h3>Counting:</h3>");

for (var i = 1; i <= 15; i++) {

    document.write(i + ", ");

}
//b
document.write("<h3>Reverse Counting:</h3>");

for (var i = 10; i >= 1; i--) {

    document.write(i + ", ");

}
//c
document.write("<h3>Even:</h3>");

for (var i = 0; i <= 20; i = i + 2) {

    document.write(i + ", ");

}
//d
document.write("<h3>Odd:</h3>");

for (var i = 1; i <= 19; i = i + 2) {

    document.write(i + ", ");

}
//e
document.write("<h3>Series:</h3>");

for (var i = 2; i <= 20; i = i + 2) {

    document.write(i + "k, ");

}



//7
var item = ["cake", "apple pie", "cookie", "chips", "patties"];

var userItem = prompt("enter your item do you want to order");

var found = false;

for (var i = 0 ; i < item ; i++ ){

      if (  userItem === item[i]){

        found = true;


        document.write(
        item + " is available at index " + i + " in our bakery"
        );

        break;
    }
}

if (found === false) {

    document.write(
        "We are sorry. " + item + " is not available in our bakery"
    );

}


//8
var A = [24, 53, 78, 91, 12];

var largest = A[0];

for (var i = 1; i < A.length; i++) {

    if (A[i] > largest) {

        largest = A[i];

    }

}

document.write("Array items: " + A + "<br>");

document.write("The largest number is " + largest);

//9
var A = [24, 53, 78, 91, 12];

var smallest = A[0];

for (var i = 1; i < A.length; i++) {

    if (A[i] < smallest) {

        smallest = A[i];

    }

}

document.write("Array items: " + A + "<br>");

document.write("The smallest number is " + smallest);

//10
for (var i = 5; i <= 100; i += 5) {

    document.write(i + ", ");

}

