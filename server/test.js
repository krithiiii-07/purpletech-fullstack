const { MongoClient, ServerApiVersion } = require('mongodb');

const uri = "mongodb+srv://krithihawork27_db_user:Purpletech123@clusterk.wmxexeo.mongodb.net/?retryWrites=true&w=majority&appName=ClusterK";

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {
    await client.connect();
    await client.db("admin").command({ ping: 1 });
    console.log("Connected successfully!");
  } finally {
    await client.close();
  }
}

run().catch(console.error);