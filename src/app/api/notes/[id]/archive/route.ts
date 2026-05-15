import prisma from "@/lib/db/prisma";
import { NextResponse } from "next/server";

export async function PATCH(
  req: Request,
  { params }: { params: { id: string } }
) {
  await prisma.note.update({
    where: {
      id: params.id,
    },
    data: {
      archived: true,
    },
  });

  return NextResponse.json({
    message: "Note archived",
  });
}