import fs from "node:fs";
import path from "node:path";
import { MongoClient } from "mongodb";

function loadEnvFile(filePath) {
  if (!fs.existsSync(filePath)) {
    return {};
  }

  const content = fs.readFileSync(filePath, "utf8");
  const values = {};

  for (const line of content.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#") || !trimmed.includes("=")) {
      continue;
    }

    const index = trimmed.indexOf("=");
    const key = trimmed.slice(0, index).trim();
    const value = trimmed.slice(index + 1).trim();
    values[key] = value;
  }

  return values;
}

const rootDir = process.cwd();
const envCandidates = [".env.local", ".env", ".env.example"];
const fileValues = Object.fromEntries(
  envCandidates.flatMap((fileName) => Object.entries(loadEnvFile(path.join(rootDir, fileName))))
);

const mongoUri = process.env.MONGODB_URI || fileValues.MONGODB_URI;
const dbName = process.env.MONGODB_DB_NAME || fileValues.MONGODB_DB_NAME || "datavista";

if (!mongoUri) {
  throw new Error("MONGODB_URI is missing. Add it to .env.local or .env.example first.");
}

const dummyData = [
  {
    fullName: "Rahul Sharma",
    certificateCode: "DVS-2026-001",
    mobileNumber: "9876543210",
    email: "rahul@gmail.com",
    courseName: "Data Analytics",
    issuedOn: "2026-03-12",
  },
  {
    fullName: "Priya Verma",
    certificateCode: "DVS-2026-002",
    mobileNumber: "9123456780",
    email: "priya@gmail.com",
    courseName: "Web Development",
    issuedOn: "2026-03-18",
  },
  {
    fullName: "Amit Kumar",
    certificateCode: "DVS-2026-003",
    mobileNumber: "9988776655",
    email: "amit@gmail.com",
    courseName: "Cloud Computing",
    issuedOn: "2026-03-25",
  },
  {
    fullName: "Neha Singh",
    certificateCode: "DVS-2026-004",
    mobileNumber: "9012345678",
    email: "neha@gmail.com",
    courseName: "UI/UX Design",
    issuedOn: "2026-03-29",
  },
];

const client = new MongoClient(mongoUri);

try {
  await client.connect();
  const db = client.db(dbName);
  const collection = db.collection("certificates");

  const operations = dummyData.map((record) => ({
    updateOne: {
      filter: { certificateCode: record.certificateCode },
      update: { $set: record },
      upsert: true,
    },
  }));

  const result = await collection.bulkWrite(operations);
  console.log(`Seed complete for database: ${dbName}`);
  console.log(`Upserted: ${result.upsertedCount}, Modified: ${result.modifiedCount}`);
} finally {
  await client.close();
}
