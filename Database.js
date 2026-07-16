const { MongoClient } = require("mongodb");
const url =
  "mongodb+srv://nrajraj67_nodeJs:7UkWCqDElWyEc0b6@cluster0.zkyi8xh.mongodb.net/";
const client = new MongoClient(url);
const dbName = "HelloWorld";

async function main() {
  // Use connect method to connect to the server
  await client.connect();
  console.log("Connected successfully to server");
  const db = client.db(dbName);
  const collection = db.collection("User");

  const data = {
    firstname: "deepika",
    lastname: "padukone",
    city: "Mumbai",
    Country: "India",
    phoneNo: "6224242428",
  };

  //Insert
  const insertResult = await collection.insertMany([data]);
  console.log("Inserted documents =>", insertResult);

  //Read
  const findResult = await collection.find({}).toArray();
  console.log("Found documents =>", findResult);

  return "done.";
}

main()
  .then(console.log)
  .catch(console.error)
  .finally(() => client.close());

// Notes
// Go to mongoDb website
// Create a free Mo clusetr
// Create a user
// get the connection string
// Install MongoDb Compass
