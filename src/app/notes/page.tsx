import Note from "@/components/Note";
import prisma from "@/lib/db/prisma";
import { auth } from "@clerk/nextjs";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "IntelliNote - Notes",
};

interface NotesPageProps {
  searchParams: {
    search?: string;
  };
}

export default async function NotesPage({
  searchParams,
}: NotesPageProps) {
  const { userId } = auth();

  if (!userId) throw Error("userId undefined");

  const search = searchParams.search || "";

  const allNotes = await prisma.note.findMany({
    where: {
      userId,
      OR: [
        {
          title: {
            contains: search,
            mode: "insensitive",
          },
        },
        {
          content: {
            contains: search,
            mode: "insensitive",
          },
        },
      ],
    },
    orderBy: {
      updatedAt: "desc",
    },
  });

  return (
    <div>

      <form className="mb-6">
        <input
          type="text"
          name="search"
          placeholder="Search notes..."
          defaultValue={search}
          className="w-full border rounded-lg px-4 py-2"
        />
      </form>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {allNotes.map((note) => (
          <Note note={note} key={note.id} />
        ))}

        {allNotes.length === 0 && (
          <div className="col-span-full text-center">
            No notes found.
          </div>
        )}
      </div>

    </div>
  );
}