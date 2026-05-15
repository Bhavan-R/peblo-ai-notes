import prisma from "@/lib/db/prisma";
import { NextResponse } from "next/server";

export async function POST(
  req: Request,
  { params }: { params: { id: string } }
) {
  const note = await prisma.note.findUnique({
    where: {
      id: params.id,
    },
  });

  if (!note) {
    return NextResponse.json(
      { error: "Note not found" },
      { status: 404 }
    );
  }

  const content = note.content || "";

  const summary =
    content.length > 120
      ? content.slice(0, 120) + "..."
      : content;

  const actionItems =
    "- Review this note\n- Follow up on pending tasks";

  const suggestedTitle =
    note.title || "AI Suggested Note";

  const updatedNote = await prisma.note.update({
    where: {
      id: note.id,
    },
    data: {
      summary,
      actionItems,
      suggestedTitle,
    },
  });

  return NextResponse.json(updatedNote);
}