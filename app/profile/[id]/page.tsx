'use client'
import { useSearchParams, useParams } from "next/navigation"

 {/* 
 1. We send the data 
 2. It's time to recive data 
  btw it will work for all types of pages not just dynamic pages
 
  In JSX we have only one way to recieve data; whatever you sent data 
  can be recieved through function params, but why ? 
    cause what is JSX ? basically a js function 
How to write funtion in JS ?
//  round brackets contains the variable 
function add(a, b) {
then by that we use it in the function 
  return a + b;
}

same in JSX: props is basicaly parms 
function User(props) {
  return <h1>{props.name}</h1>;
}

The JSX: 
<User name="Aman" age={25} />

compiles to: 
createElement method takes a function(user) and object 
React.createElement(User, {
  name: "Aman",
  age: 25
});

then React interanlly calls/execute the function and paas params/props/args 
User({ name: "Aman", age: 25 });

so, in function or JSX(literaly function) data flows through args/props/params

one more thing the way we used to do in NextJS you can't pass props like ReactJS cause
❌ Pages in Next.js are separate routes, not parent–child components.
❌ You can’t directly pass props between pages.
basically every page is diff entity jiska kisi se kuchh lena dena nahi hai ! but in React we had concept of parent-child relationship

  */}
 
// params is in object so we can destructure it 
  // one more thing that you know we are working in server by default 
  // nextJS executes on server so they will send promise so await them 

  // {params, searchParams}
const Id = () => {
  // intialize the hook
  const params = useParams()
 const searchParams = useSearchParams()

//  now get the queries
const name = searchParams.get("name")


console.log("params", params.id)
// what's id ? [id] this one 
console.log("searchParams", name)

// console.log("hello")
  // Params for accepting params
  // searchParams for accepting queries 
  //  const h = await params
  //  const s = await searchParams
  // // console.log("params", params)
  // console.log("h", h)
  // // console.log("SearchParams", searchParams)
  // console.log("s", s)
  return (
    <div>
        Hello, from dynamic page
    </div>
  )
}

export default Id