import prisma from "@/lib/db/prisma";

interface PageProps {
  params: {
    shareId: string;
  };
}

export default async function SharedNotePage({
  params,
}: PageProps) {
  const note = await prisma.note.findFirst({
    where: {
      shareId: params.shareId,
      isPublic: true,
    },
  });

  if (!note) {
    return <div className="p-10">Note not found</div>;
  }

  return (
    <div className="max-w-2xl mx-auto p-10">
      <h1 className="text-3xl font-bold mb-4">
        {note.title}
      </h1>

      <p className="whitespace-pre-line">
        {note.content}
      </p>
    </div>
  );
}