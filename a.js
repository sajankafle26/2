// variables Scope => variable where to access?
/*
3 type of scope 
1. global scope (var decleared outside of function can be access every where)
2. function scope(local) (variable )
3. block scope 
*/
let message='hello'
function abc(){
    console.log(message)
}
abc()
 console.log(message)



 
function abc(){
    var message1='hello'
    console.log(message1)
}
abc()
//  console.log(message1)

{
    let a=4
    console.log(a)
}
 //console.log(a)

//  lexical
function outer()
{
    let aa=5
    function inner()
    {
        console.log(aa)
    }
}
outer()

//hoisting => it is behaviour of js where decleared move on top before exceute 

console.log(m)
var m=function() // variable declearation 
{
    console.log("hi")
}


k()
function k() // function declearation 
{
   console.log("hi") 
}