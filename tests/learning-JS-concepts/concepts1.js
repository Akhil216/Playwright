console.log("Hello World"); 
let a= 4;
console.log(typeof(a));

let marks = Array(6);
marks[0]= 900;
marks[1]= 200;
marks[2]= 300;
marks[3]= 400;
marks[4]= 500;
marks[5]= 600;
console.log(marks);

var sum = 0; 
// var totalMarks=0;
var totalMarks= marks.reduce((sum, mark)=> sum+mark, 0);
console.log("marks are -----------", totalMarks);
// var divisibles=[];
// var divisbles = marks.reduce((acc, mark) => {}
    

let newFilterScores = marks.filter(mark => mark%150==0);
console.log(" -----------------", newFilterScores);


//sorting the total marks array
marks.sort((a,b) => b-a);
console.log("sorted array is", marks);