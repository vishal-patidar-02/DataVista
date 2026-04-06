import { NextResponse } from "next/server";
import getMongoClient from "@/lib/mongodb";

function clean(value) {
  return value.trim();
}

function normalizePhone(value) {
  return value.replace(/\D/g, "");
}

export async function POST(req) {
  try {
    const body = await req.json();

    const fullName = clean(body.fullName ?? "");
    const certificateCode = clean(body.certificateCode ?? "").toUpperCase();
    const mobileNumber = normalizePhone(body.mobileNumber ?? "");
    const email = clean(body.email ?? "").toLowerCase();

    if (!fullName || !certificateCode || !mobileNumber || !email) {
      return NextResponse.json(
        { verified: false, message: "All fields are required." },
        { status: 400 }
      );
    }

    const client = await getMongoClient();
    const db = client.db(process.env.MONGODB_DB_NAME);
    const collection = db.collection("certificates");

    const certificate = await collection.findOne({
      certificateCode,
      fullName: { $regex: `^${fullName}$`, $options: "i" },
      mobileNumber,
      email,
    });

    if (!certificate) {
      return NextResponse.json({
        verified: false,
        message: "Certificate not found. Please check your details.",
      });
    }

    return NextResponse.json({
      verified: true,
      message: "Certificate verified successfully.",
      data: {
        fullName: certificate.fullName,
        certificateCode: certificate.certificateCode,
        courseName: certificate.courseName ?? null,
        issuedOn: certificate.issuedOn ?? null,
      },
    });
  } catch {
    return NextResponse.json(
      {
        verified: false,
        message: "Server error while verifying certificate.",
      },
      { status: 500 }
    );
  }
}
