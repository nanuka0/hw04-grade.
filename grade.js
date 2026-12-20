// grade.js - grade for a score from 0 to 100
const score = 100;
let grade;
if (score >= 91) {
  grade = "A";
}
else if (score >= 81) { 
    grade = "B"
}
else if (score >= 71) { 
    grade = "C"
}
else if (score >= 61) {

     grade = "D"
}
else if (score >= 51) { 
    grade = "F"
}
else  { 
   grade = "X"
} 
const status = score >= 51 ? "Passed" : "Not Passed"
console.log(status)

let message = " "
switch (grade) { 
    case "A":
    message = "ფრიადი"
    break 
 case "B": 
 message = "ძალიან კარგი"
 break 
case "C":
    message = "საშუალო"
break
    case "D":
message = "დამაკმაყოფილებელი"
break 
case "F":
    message = "ძლივს ჩაბარებული"
    break 
default: 
message = "ჩაჭრილი"
break 
}
console.log(message)
console.log(score, grade, status, message) 
