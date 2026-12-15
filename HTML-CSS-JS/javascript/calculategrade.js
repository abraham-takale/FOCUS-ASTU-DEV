

function calculateGrade(score){
    if (score<=89 &&score >=80) {
        return "A";
    }
    else if (score <=79 && score>=70){
        return "B";
    }
    else if (score <=69 && score <= 60 ){
        return "C";
    }
    else if (score >=0 && score <=60){
        return "F";
    }
    else {
        return "Invalid mark";
    }
}
console.log("your Grade is : " + calculateGrade(80));

