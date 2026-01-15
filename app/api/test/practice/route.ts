import { create } from "domain";

// Let's say we have DB
const userDb = [
  { id: 1, name: "Billi" },
  { id: 2, name: "Chuha" },
];

// Firstly we will fetch the data from DB

// no need to use request param cause we don't have to do anything with body
// Yeah, the only thing we do with request param to convert body-data(readable stream) into JSON
export async function GET() {
  return new Response(JSON.stringify(userDb), {
    status: 200,
    statusText: "OK",
    headers: { "content-type": "application/json" },
  });
}

export async function POST(request: Request) {
  // You have to convert you data from readable stream to JSON
  const body = await request.json();
  const {id, name} = body

  // Create new user
  const newUser = {
    id: id,
    name: name,
  };

// push the user in DB 
// why ? cause after POSTING user on server then have to add user in DB
// so, that next time when you use fetch method then you can get the newUser

userDb.push(newUser)
//   JSON.stringify(userDb.push(newUser)
// userDb.push(newUser) array.push() method return length of an array

// Server will return newUser
  return new Response(JSON.stringify(newUser), {
    status: 201,
    // Ignore it cause it's not necessary
    // statusText: "Created New User",
    headers: { "content-type": "application/json" },
  });
}
