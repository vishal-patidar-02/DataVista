import { MongoClient } from "mongodb";

const globalWithMongo = global;

export default function getMongoClient() {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    throw new Error("Missing MONGODB_URI environment variable.");
  }

  const client = new MongoClient(uri, {
    appName: "datavista-certificate-verifier",
  });

  const clientPromise = globalWithMongo._mongoClientPromise ?? client.connect();

  if (process.env.NODE_ENV !== "production") {
    globalWithMongo._mongoClientPromise = clientPromise;
  }

  return clientPromise;
}
