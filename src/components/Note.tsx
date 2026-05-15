"use client";

import { Note as NoteModel } from "@prisma/client";
import { useState } from "react";
import AddEditNoteDialog from "./AddEditNoteDialog";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";

interface NoteProps {
  note: NoteModel;
}

export default function Note({ note }: NoteProps) {
  const [showEditDialog, setShowEditDialog] = useState(false);

  const [summary, setSummary] = useState(note.summary || "");
  const [actionItems, setActionItems] = useState(
    note.actionItems || ""
  );
  const [suggestedTitle, setSuggestedTitle] = useState(
    note.suggestedTitle || ""
  );

  const wasUpdated = note.updatedAt > note.createdAt;

  const createdUpdatedAtTimestamp = (
    wasUpdated ? note.updatedAt : note.createdAt
  ).toDateString();

  const handleShare = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();

    const res = await fetch(`/api/notes/${note.id}/share`, {
      method: "POST",
    });

    const data = await res.json();

    navigator.clipboard.writeText(data.url);

    alert("Share link copied!");
  };

  const handleAI = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();

    const res = await fetch(`/api/notes/${note.id}/ai`, {
      method: "POST",
    });

    const data = await res.json();

    setSummary(data.summary);
    setActionItems(data.actionItems);
    setSuggestedTitle(data.suggestedTitle);

    alert("AI generated!");
  };

  const handleArchive = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();

    await fetch(`/api/notes/${note.id}/archive`, {
      method: "PATCH",
    });

    alert("Note archived!");
  };

  return (
    <>
      <Card
        className="cursor-pointer transition-shadow hover:shadow-lg"
        onClick={() => setShowEditDialog(true)}
      >
        <CardHeader>
          <CardTitle>{note.title}</CardTitle>
          <CardDescription>
            {createdUpdatedAtTimestamp}
            {wasUpdated && " (updated)"}
          </CardDescription>
        </CardHeader>

        <CardContent>
          <p className="whitespace-pre-line mb-4">
            {note.content}
          </p>

          <div className="flex gap-2 mb-4 flex-wrap">
            <button
              onClick={handleShare}
              className="bg-blue-500 text-white px-3 py-1 rounded"
            >
              Share
            </button>

            <button
              onClick={handleAI}
              className="bg-purple-500 text-white px-3 py-1 rounded"
            >
              AI Summary
            </button>

            <button
              onClick={handleArchive}
              className="bg-gray-700 text-white px-3 py-1 rounded"
            >
              Archive
            </button>
          </div>

          {summary && (
            <div className="border rounded-lg p-3">
              <h3 className="font-bold">Summary</h3>
              <p>{summary}</p>

              <h3 className="font-bold mt-2">Action Items</h3>
              <p className="whitespace-pre-line">{actionItems}</p>

              <h3 className="font-bold mt-2">Suggested Title</h3>
              <p>{suggestedTitle}</p>
            </div>
          )}
        </CardContent>
      </Card>

      <AddEditNoteDialog
        open={showEditDialog}
        setOpen={setShowEditDialog}
        noteToEdit={note}
      />
    </>
  );
}