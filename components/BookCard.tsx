"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import LibraryButton from "@/components/library-button";

type Book = {
  id: number;
  title: string;
  author: string;
};

type BookCardProps = {
  book: Book;
  onEdit: (book: Book) => void;
  onRemove: (id: number) => void;
  onSaveEdit: (id: number, title: string, author: string) => void;
  onCancelEdit: () => void;
  isEditing: boolean;
};

export default function BookCard({
  book,
  onEdit,
  onRemove,
  onSaveEdit,
  onCancelEdit,
  isEditing,
}: BookCardProps) {
  const [editTitle, setEditTitle] = useState(book.title);
  const [editAuthor, setEditAuthor] = useState(book.author);

  const handleSave = () => {
    if (editTitle.trim() === "" || editAuthor.trim() === "") {
      alert("Please enter both title and author");
      return;
    }
    onSaveEdit(book.id, editTitle.trim(), editAuthor.trim());
    setEditTitle("");
    setEditAuthor("");
  };

  const handleCancel = () => {
    setEditTitle(book.title);
    setEditAuthor(book.author);
    onCancelEdit();
  };

  return (
    <Card className="shadow-lg hover:shadow-xl transition-shadow">
      <CardContent className="p-6">
        {isEditing ? (
          // Edit mode
          <div className="space-y-4">
            <Input
              type="text"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              placeholder="Edit Title"
            />
            <Input
              type="text"
              value={editAuthor}
              onChange={(e) => setEditAuthor(e.target.value)}
              placeholder="Edit Author"
            />
            <div className="flex gap-2 justify-end">
              <LibraryButton variant="remove" onClick={handleCancel}>
                Cancel
              </LibraryButton>
              <LibraryButton variant="add" onClick={handleSave}>
                Save
              </LibraryButton>
            </div>
          </div>
        ) : (
          // Display mode
          <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
            <div>
              <h3 className="text-xl font-bold text-slate-900">
                {book.title}
              </h3>
              <p className="text-slate-600">by {book.author}</p>
            </div>
            <div className="flex gap-2">
              <LibraryButton
                variant="edit"
                onClick={() => {
                  onEdit(book);
                  setEditTitle(book.title);
                  setEditAuthor(book.author);
                }}
              >
                Edit
              </LibraryButton>
              <LibraryButton
                variant="remove"
                onClick={() => onRemove(book.id)}
              >
                Remove
              </LibraryButton>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
