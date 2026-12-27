import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const body = await request.json();

    if (body.website) {
      return NextResponse.json({ error: "Submission rejected." }, { status: 400 });
    }

    if (![body.name, body.email, body.projectType, body.description].every(value => typeof value === "string" && value.trim())) {
      return NextResponse.json({ error: "Required fields are missing." }, { status: 400 });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email)) {
      return NextResponse.json({ error: "A valid email is required." }, { status: 400 });
    }

    if (body.description.trim().length < 20) {
      return NextResponse.json({ error: "Describe the project in at least 20 characters." }, { status: 400 });
    }

    const endpoint = process.env.CONTACT_FORM_ENDPOINT;
    if (!endpoint) {
      return NextResponse.json({ error: "No verified form backend is configured." }, { status: 503 });
    }

    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(process.env.CONTACT_FORM_API_KEY
          ? { Authorization: `Bearer ${process.env.CONTACT_FORM_API_KEY}` }
          : {}),
      },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      return NextResponse.json({ error: "The form service could not accept the inquiry." }, { status: 502 });
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "The inquiry could not be processed." }, { status: 400 });
  }
}
