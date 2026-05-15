import prisma from "@/lib/db/prisma";
import { auth } from "@clerk/nextjs";

export default async function DashboardPage() {
  const { userId } = auth();

  if (!userId) {
    return <div>Unauthorized</div>;
  }

  const notes = await prisma.note.findMany({
    where: {
      userId,
    },
    orderBy: {
      updatedAt: "desc",
    },
  });

  const totalNotes = notes.length;

  const publicNotes = notes.filter(
    (note) => note.isPublic
  ).length;

  const latestNote = notes[0];

  return (
    <div className="max-w-3xl mx-auto p-10">
      <h1 className="text-4xl font-bold mb-8">
        Dashboard
      </h1>

      <div className="grid gap-4 sm:grid-cols-2">

        <div className="border rounded-lg p-5">
          <h2 className="text-xl font-semibold">
            Total Notes
          </h2>

          <p className="text-3xl mt-2">
            {totalNotes}
          </p>
        </div>

        <div className="border rounded-lg p-5">
          <h2 className="text-xl font-semibold">
            Public Notes
          </h2>

          <p className="text-3xl mt-2">
            {publicNotes}
          </p>
        </div>

        <div className="border rounded-lg p-5 sm:col-span-2">
          <h2 className="text-xl font-semibold mb-2">
            Recently Updated
          </h2>

          {latestNote ? (
            <div>
              <p className="font-bold">
                {latestNote.title}
              </p>

              <p className="text-sm text-gray-500">
                {latestNote.updatedAt.toDateString()}
              </p>
            </div>
          ) : (
            <p>No notes yet</p>
          )}
        </div>

      </div>
    </div>
  );
}