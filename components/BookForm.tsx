"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import LibraryButton from "@/components/library-button";

type BookFormProps = {
  onAddBook: (title: string, author: string) => void;
};

export default function BookForm({ onAddBook }: BookFormProps) {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");

  const handleSubmit = () => {
    if (title.trim() === "" || author.trim() === "") {
      alert("Please enter both title and author");
      return;
    }

    onAddBook(title.trim(), author.trim());
    setTitle("");
    setAuthor("");
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleSubmit();
    }
  };

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle className="text-xl">Add New Book</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            type="text"
            placeholder="Book Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onKeyPress={handleKeyPress}
          />
          <Input
            type="text"
            placeholder="Author Name"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            onKeyPress={handleKeyPress}
          />
        </div>
        <LibraryButton variant="add" onClick={handleSubmit}>
          Add Book
        </LibraryButton>
      </CardContent>
    </Card>
  );
}
