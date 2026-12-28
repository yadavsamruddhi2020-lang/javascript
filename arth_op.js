let a=20
let b=10
let choice=4
switch(choice){
    case 1:
        console.log("addition:",a+b)
        break
    case 2:
        console.log("Subtraction =", a - b);
        break;

    case 3:
        console.log("Multiplication =", a * b);
        break;

    case 4:
        console.log("Division =", a / b);
        break;

    default:
        console.log("Invalid choice");
}