// POST method
// firstly I'll say that in POST method you have to send something from client:
// don't do mistake of that day(AI image app) cause it will give you 405 error
// if you open it on browser; send it from client/postman

// what does it do ? when the url(http//:localhost:3000/api/test/post will be hit
// then Client wants that server should ACCEPT data(that client send) and
// DO something with it.

// Now what to do with data ?
// 1. Storing the data
// 2. Trigger some process (send email)

// by above you can understand fo storing server needs DB

// Can be made using two methdods
// 1. Supbase, mongodb etc etc
// 2. Server's local storage - let me again remind you that server is just a
// computer that can have storage

// btw in local storage datat disappear if you close the server, but in
// supabase it will be for whole life cause supabase' team is managing it

// 1. Storing data in db:
// We want to store somethng in , so there should be a db
// This is emtpy db that accepts id and name
const localDb: { id: number; name: string }[] = [];

// You know that the client(can be your site on the browser or Postman) will send the data to the server
// so we have to read and for that we have request param
export async function POST(request: Request) {
  // Read the data from client
  // json() method converts data into JSON so that we can use it
  // Also “I expect that client will send data in the JSON
  // so, you have to send data(from client/http-client(Postman)) in JSON formatelse face error
  // console.log("REQUEST", request);
  // console.log("BODY STREAM:", request.body)

  const data = await request.json();
  // console.log("DATA", data);
  //  now create data that will be stored in the DB
  // jo bhi data aayega add it in new data
  const newUser = { id: data.id, name: data.name };

  // Now store the data
  localDb.push(newUser);

  //  data from client will come as server
  // Now whole world knows that if we want to send something on server
  // than data should be in JSON
  // so,let's convert it into JSON so use JSON method
  return new Response(JSON.stringify(newUser), {
    // for creating something on server have to use 201 status code
    status: 201,
    statusText: "OK",
    headers: {
      "content-type": "application/json",
    },
  });
}

// So, how does it work ?
// 1. We need a db
// 2. Client will send the data
// 3. accept the data
// 4. store the data in db
// 5. write the response code

// tip: learn to write proper JSON

// Let's try GET method in this
// accept the response from server by request params
export async function GET() {
  // You know that we stored data in localDb
  // now it's time to read; whatever data convert into
  // now return the response from server
  return new Response(JSON.stringify(localDb), {
    status: 200,
    headers: {
      "content-type": "application/json",
    },
    statusText: "OK",
  });
}

// Diff between them:
// POST → reads data from request.body

// GET → reads data from server memory / database
