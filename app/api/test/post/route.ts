// POST method
// what does it do ? when the url(http//:localhost:3000/api/test/post will be hit 
// then Client wants that server should ACCEPT data(that client send) and 
// DO something with it.

// Now what to do with data ?
// 1. Storing the data on server
// 2. server controls db so can be use for adding new data in DB
// 3. Trigger some process (send email)

// by above you can understand fo storing/creating server needs DB

// Can be made using two methdods
// 1. Supbase, mongodb etc etc
// 2. Server's local storage - let me again remind you that server is just a 
// computer that can have storage  

// btw in local storage datat disappear if you close the server but in 
// supabase it will be whole life cause supabase' team is managing it 


 

// We want to post somethng on server so there should be a db 
// let's create db
// const users = [{
//   userId: 1,
//   name: "Chuha"
// },

// ]


// 1. Storing data in db:
// This is emtpy db that accepts id and name 
const localDb:{id:number, name:string}[] = []

// You know that the client(can be your site on the browser or Postman) will send the data to the server
// so we have to read and for that we have request param 
export async function POST(request:Request) {  
  // Read the data from client
  // json() method converts data into JSON so that we can use it 
  // Also “I expect that client will send data in the JSON 
  // so, you have to send data(from client/http-client(Postman)) in JSOn else face error
 const data = await request.json()

//  now create data that will be stored in the DB
// jo bhi data aayega add it in new data
const newUser = {id: data.id , name: data.name }

// Now store the data 
localDb.push(newUser)

  //  data from client will come as server
  // Now whole world knows that if we want to send something on server 
  // than data should be in JSON 
  // so,let's convert it into JSON so use JSON method
  return new Response(JSON.stringify(newUser) ,{
    // for creating something on server have to use 201 status code
    status: 201,
    statusText: "OK",
    headers:{
      "content-type":"application/json"
    }
  })  }

  // export async function GET() {  
   
  //   // Now whole world knows that if we want to send something on server 
  //   // than data should be in JSON 
  //   // so,let's convert it into JSON so use JSON method
  //   return new Response("Got the user" ,{
  //     // for creating something on server have to use 201 status code
  //     status: 201,
  //     statusText: "OK",
  //     headers:{
  //       "content-type":"text/plain"
  //     }
  //   })  }