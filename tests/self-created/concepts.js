const akhil ={
    firstName: "Akhil",
    lastName: "Dhingra",
    age: 29,
    tellMeAboutYourself: function(){
        return console.log("My name is akhil Dhingra. What is your name?");
    }
}
// console.log(akhil.tellMeAboutYourself());

const names = ["Akhil", "Dhingra", "29"];
console.log(names[0]);
names.unshift("katie");
// console.log(names);
// console.log(names.indexOf("irjgork"));
names.push("irjgork");
names.forEach((name,index) => {
    console.log(name, index);
});



function fetchDDataFromServer(callback) {
    setTimeout(() => {
        console.log("Data fetched from server");
        const data = "data fetched";
        callback(data); // Call the callback with the fetched data
    }, 3000);
}

function processData(data) {
    console.log("Processing data:", data);
}

fetchDDataFromServer(processData);

