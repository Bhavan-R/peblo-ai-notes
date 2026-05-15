import prisma from "@/lib/db/prisma";
import { NextResponse } from "next/server";

export async function POST(
  req: Request,
  { params }: { params: { id: string } }
) {
  const shareId = crypto.randomUUID();

  await prisma.note.update({
    where: {
      id: params.id,
    },
    data: {
      shareId,
      isPublic: true,
    },
  });

  return NextResponse.json({
    url: `http://localhost:3000/shared/${shareId}`,
  });
}