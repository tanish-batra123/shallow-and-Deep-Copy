//primitive type
let a=10;
let b=a;
b=20
console.log(a);
console.log(b);

//primitive types they copies values not rerfrence

//refrence type
const obj1={
    name:"tanish",
}
const obj2=obj1;
obj2.name="gyan";
console.log(obj1.name);
console.log(obj2.name);

//shallow copy only copies the first level of obj or arr ,
// if nested obj or arr are present then it store it's refrence

const arr=[1,2,3,
    {
        a:"hff",
    }
]
//spread operator creates a shallow copy 
// const arr1=[...arr];
// arr1[2]=5;
// arr1[3].a="evghh";
// console.log(arr1);
// console.log(arr);

//deep copy make independent copy of obj arr
//deep copy craetes by using structurted clone or json.parse.stringify
// const deepcopy=structuredClone(arr);
// deepcopy[2]=5;
// deepcopy[3].a="evghh";
// // console.log(deepcopy);
// // console.log(arr);

const newDeepCopy=JSON.parse(JSON.stringify(arr));
newDeepCopy[2]=5;
newDeepCopy[3].a="evghh";
console.log(newDeepCopy);
console.log(arr);
// problems of JSON.parse(JSON.stringify(obj))
//Cannot Handle Circular References
const obj3 = {};
obj3.self = obj3;

// JSON.stringify(obj3);

//TypeError: Converting circular structure to JSON
//    --> starting at object with constructor 'Object'


//function are removed
//Undefined Values Are Lost
//Date Becomes a String
//NaN become null
const obj = {
    name: "Tanish",
    a:undefined,
    b:NaN,
    date:new Date(),
    
};

const copy = JSON.parse(JSON.stringify(obj));
const newcopy=structuredClone(obj);
console.log(copy);
console.log(typeof(obj.date));
console.log(typeof(copy.date));

console.log("structured clone : ",newcopy);

//structuredClone() only clones structured data. Functions represent executable code and may capture closures, execution context, and references that cannot be safely duplicated. Therefore, the 
// structured clone algorithm does not support functions
//  and throws a DataCloneError when one is encountered.



















