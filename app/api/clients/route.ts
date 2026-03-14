import { NextResponse } from "next/server";

import { createClient, listClients } from "@/services/client-service";

export async function GET() {
  const clients = await listClients();
  return NextResponse.json(clients);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    if (!body.name || !body.email) {
      return NextResponse.json({ error: "Name and email are required." }, { status: 400 });
    }

    const client = await createClient({
      name: body.name,
      email: body.email,
      age: Number(body.age),
    });

    return NextResponse.json(client, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unable to create client.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
