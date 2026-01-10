// GET method

// If we want to use GET method then there should be some data on server 
// so added data on server's memory (know that we are wrting code on server in NextJS)
const users = [
  { id: 1, name: 'Alice' },
  { id: 2, name: 'Bob' }
];

// We have GET method
// Request: if browser hit this url ? http//:localhost:3000/api/users
// then this http method will execute
// So, you know that server has to send something to client
// basically has to return it  
export async function GET(request: Request) {   

  // Server will return/send something to client
  // How to return ? you in function to return someting have to use return statement
  // then we have to use Response Class
  // It's a class that represents server's Http resposne



  // Response class two things: body and options as an object
  // btw you can check the response from the server 
  // on server of this route in the browser 
  return new Response("Hello from server",{
    // by default status code is 200
    status: 200,
    statusText: "OK",
    headers:{
      // Don't try to change it too much if you don't know
      "content-type":"text/plain"
    }
  })  }