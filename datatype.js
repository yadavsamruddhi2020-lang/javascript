// primetive

let name="samruddhi";     //string
let age=21;                 //number
let x;                      //undefined
let isstudent=true;         //boolean
let value=null;             //null
let bignum=123456789045837468n;         //bigInt
let id1=Symbol("id");                   //symbol
let id2=Symbol("id");
console.log(name);
console.log(age);
console.log(x);
console.log(isstudent);
console.log(value);
console.log(bignum);
console.log(id1==id2);



// non primetive
//1) object :store key-value pair

let student={
    name:"samruddhi",
    age:20,
    city:"kolhapur"
}
console.log(student.name)
console.log(student.age)

// 2)array:store multiple value in single variable
let arr=["mango","apple","orange"]
console.log(arr);
console.log(arr[0]);

// 3) function
function greet(){
    console.log("hello ");
}
greet()


// 