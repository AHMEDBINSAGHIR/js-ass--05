
// Q1
var studentName = [];

// Q2
var students = new Array();

// Q3
var names = ["ahmed", "ali", "hassnain", "rabah"];

// Q4
var number = [1, 2, 3, 4];

// Q5
var boolean = [true, false, true, false];

// Q6
var mix = [true, 2, "ali", 5, false];

// Q7
var qualifications = ["SSC", "HSC", "BCS", "BS", "BCOM", "MS", "M.Phil", "PhD"];

document.write("<h2>Qualifications:</h2>");

for (var i = 0; i < qualifications.length; i++) {
    document.write((i + 1) + ") " + qualifications[i] + "<br>");
}

// Q8
var studentsName = ["ali", "ahmed", "rabah"];

var marks = [300, 450, 280];

var totalMarks = 500;

for (var i = 0; i < studentsName.length; i++) {

    var percentage = (marks[i] / totalMarks) * 100;

    document.write(
        "Score of " + studentsName[i] + " is " + marks[i] +
        ". Percentage: " + percentage + "%<br>"
    );
}


//Q9
var colors = ["Red", "Green", "Blue"];

document.write("Original Array: " + colors + "<br><br>");

// a. Add color at beginning
var firstColor = prompt("Enter color to add at beginning:");
colors.unshift(firstColor);

document.write("After Adding at Beginning: " + colors + "<br><br>");

// b. Add color at end
var lastColor = prompt("Enter color to add at end:");
colors.push(lastColor);

document.write("After Adding at End: " + colors + "<br><br>");

// c. Add two colors at beginning
colors.unshift("Yellow", "Pink");

document.write("After Adding Two Colors: " + colors + "<br><br>");

// d. Delete first color
colors.shift();

document.write("After Deleting First Color: " + colors + "<br><br>");

// e. Delete last color
colors.pop();

document.write("After Deleting Last Color: " + colors + "<br><br>");

// f. Add color at desired index
var index = +prompt("Enter index to add color:");
var newColor = prompt("Enter color name:");

colors.splice(index, 0, newColor);

document.write("After Adding at Index: " + colors + "<br><br>");

// g. Delete colors from desired index
var deleteIndex = +prompt("Enter index to delete colors:");
var deleteCount = +prompt("How many colors do you want to delete?");

colors.splice(deleteIndex, deleteCount);

document.write("After Deleting Colors: " + colors);

//Q11
var cities = ["Karachi", "Lahore", "Islamabad", "Quetta", "Peshawar"];

var selectedCities = cities.slice(2, 5);

document.write("Cities List: " + cities + "<br><br>");

document.write("Selected Cities List: " + selectedCities);

//Q12
var devices = [];

devices.push("Keyboard");
devices.push("Mouse");
devices.push("Printer");
devices.push("Monitor");

document.write("Array: " + devices + "<br><br>");

document.write("Out: " + devices.shift() + "<br>");
document.write("Out: " + devices.shift() + "<br>");
document.write("Out: " + devices.shift() + "<br>");
document.write("Out: " + devices.shift());

//Q13
var devices = [];

devices.push("Keyboard");
devices.push("Mouse");
devices.push("Printer");
devices.push("Monitor");

document.write("Devices: " + devices + "<br><br>");

document.write("Out: " + devices.pop() + "<br>");
document.write("Out: " + devices.pop() + "<br>");
document.write("Out: " + devices.pop() + "<br>");
document.write("Out: " + devices.pop());

//Q14
var phones = ["Apple", "Samsung", "Motorola", "Nokia", "Sony", "Haier"];

document.write("<select>");

for (var i = 0; i < phones.length; i++) {

    document.write("<option>" + phones[i] + "</option>");

}

document.write("</select>");