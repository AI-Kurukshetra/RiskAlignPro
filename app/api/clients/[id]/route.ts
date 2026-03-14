import { NextResponse } from "next/server";

import { editClient, getClientById, removeClient } from "@/services/client-service";

export async function GET(
  _request: Request,
  { params }: { params: { id: string } },
) {
  const client = await getClientById(params.id);

  if (!client) {
    return NextResponse.json({ error: "Client not found" }, { status: 404 });
  }

  return NextResponse.json(client);
}

export async function PATCH(
  request: Request,
  { params }: { params: { id: string } },
) {
  const body = await request.json();
  const client = await editClient(params.id, body);

  return NextResponse.json(client);
}

export async function DELETE(
  _request: Request,
  { params }: { params: { id: string } },
) {
  await removeClient(params.id);
  return NextResponse.json({ success: true });
}
