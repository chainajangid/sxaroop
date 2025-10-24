import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const data = await req.json();
    const orderId = "ORD" + Date.now(); // simple unique ID

    // ✅ Here you would normally save `data` to your database (MongoDB, etc.)
    // For now, just return it back as mock confirmation
    return NextResponse.json({
      success: true,
      orderId,
      ...data,
    });
  } catch (err) {
    return NextResponse.json({ success: false, error: "Server Error" }, { status: 500 });
  }
}