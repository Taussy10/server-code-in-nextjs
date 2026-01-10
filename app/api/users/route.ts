// GET method

// If we want to use GET method then there should be some data on server 
// so added data on server's memory (know that we are wrting code on server in NextJS)
const users = [
  { id: 1, name: 'Alice' },
  { id: 2, name: 'Bob' }
];

// We have GET method,
export async function GET(request: Request) {   



    // console.log("HEllo from server")
    // return new Response(JSON.stringify(users), {
    //   status: 200,
    //   headers: { 'Content-Type': 'application/json' }
    // });
  }