'use client'
import Link from "next/link"

// Diff between 
// import {useRouter} from "next/router"
import { useRouter } from "next/navigation"

// In pages router we use "next/router and in app router we use next/navigation library"

// Do you know what we do ? send data from a page to another page in the URL 
// just like we used to send data using props 
// nothing but just sending data that's it 
 
const SendData = () => {
  // initialize the router or store the router function in the variable
const router = useRouter()

  return (
  <div>
  
    {/* <button
    onClick={() => console.log("Hello")}
    >Hello</button> */}

{/* Now how to send data to dynamic-route ?
We can send:
We have two methods 
1. use Link component
2. useRouter hook

// When to use when ? 
// Link: Clicking on button 
// useRouter: navigate after api logic 

1. params aka path segements
2. queries in key-value pairs

Most important thing: /products/shoes?color=red&size=xl
products: page 
shoes: dynamic page ( that most probably list down all the shoes)
color: red (query params)
size: xl (query params)
btw /profile/<SOMETHING HERE> is dynamic route not profile/

*/}

<div className=" flex  flex-col">
    {/* Sending params using Link component */}
  <Link href={"profile/tausif"}> Move out params using Link component </Link>    
    
    {/* Sending queries using Link component
    sending queries is compulsory in this query strucutre

    Lil about href: hypertext Refernce is url container that contains the information of url meaning it has 
    pathname: Where will it go
    query: queries pathname contains 
    etc etc

    */}
  <Link href={{
    // btw you can send params also using sending query method using Link component
    pathname: "profile/params",
    // queries in key value pair so has to use object
    query: {
      userId: 12,
      name: "Tausif",
    },
    
    
  }}> Move out quries using Link component </Link>    


{/* Route methods */}
<button

// When we have to call(fn()) the function then have to use arrow function ... why ?
//  cause internal reason that I forget maybe due to how does funciton executes

onClick={() => router.push("profile/123") }
>
Move out params using use routerHook
</button>

<button
// why are we use params ? 123 ? cause we wanna show in dyanmic(id) page
// It's not compulsory to send query + params but if you are sending on dynamic page then you have to write in URL 


onClick={() => router.push("profile/123?name=query&userId=useRouter") }
>
Move out queries using useRouter hook 
</button>

  </div>


  </div>    
  )
}

export default SendData
