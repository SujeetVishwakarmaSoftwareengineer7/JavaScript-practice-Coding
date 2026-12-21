// primitive
// call byvalue
// 7 types, string, number , boolean, null, undefined,symbol,
// bigint is also a datype big int

// reference datatype means  on primitive datatype
// reference -> arrays, objects , function

const score = 100;
const scorevalue = 2992.3;

const login = false;
const outsidetemp = null;
let useremail; 

const id = Symbol('123');
const anotherid = Symbol('123');

console.log(id == anotherid);

const bignumber = 2321123323322n;
console.log(bignumber);


// array  object functions

const heroes = ["saktiman", " magrah", " doga"];
//objects
let myobj = {
    name: "hetesh",
    age: 22,
}

//fuction

const myfunction = function() {
    console.log("hell world");
}

console.log(typeof myfunction
);

////////////////////////////////////////////////////////////

// stackand heap memory

// primitive = heap
// non primitive =  heap ( non-   p rimive af this isthe main type and this);

