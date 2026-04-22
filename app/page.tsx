"use client";

import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import SearchBar from "@/components/SearchBar";
import BookForm from "@/components/BookForm";
import BookCard from "@/components/BookCard";

type Book = {
  id: number;
  title: string;
  author: string;
};

export default function Home() {
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState<Book[]>([]);
  const [editingId, setEditingId] = useState<number | null>(null);

  // Load books from localStorage on mount
  useEffect(() => {
    const savedBooks = localStorage.getItem("books");
    if (savedBooks) {
      try {
        setBooks(JSON.parse(savedBooks));
      } catch (error) {
        console.error("Error loading books from localStorage:", error);
      }
    }
  }, []);

  // Save books to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("books", JSON.stringify(books));
  }, [books]);

  // Filter books based on search query
  const filteredBooks = books.filter((book) =>
    query === ""
      ? true
      : book.title.toLowerCase().includes(query.toLowerCase()) ||
        book.author.toLowerCase().includes(query.toLowerCase())
  );

  // Handle adding a new book
  const handleAdd = (title: string, author: string) => {
    const newBook: Book = {
      id: Date.now(),
      title,
      author,
    };

    setBooks([newBook, ...books]);
  };

  // Handle removing a book
  const handleRemove = (id: number) => {
    setBooks(books.filter((book) => book.id !== id));
  };

  // Handle editing a book
  const handleEdit = (book: Book) => {
    setEditingId(book.id);
  };

  // Handle saving edited book
  const handleSaveEdit = (id: number, title: string, author: string) => {
    setBooks(
      books.map((book) =>
        book.id === id
          ? {
              ...book,
              title,
              author,
            }
          : book
      )
    );

    setEditingId(null);
  };

  // Handle canceling edit
  const handleCancelEdit = () => {
    setEditingId(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-2">
            📚 Library Management System
          </h1>
          <p className="text-slate-600 text-lg">
            Organize and manage your book collection
          </p>
        </div>

        {/* Search Section */}
        <div className="mb-6">
          <SearchBar value={query} onChange={setQuery} />
        </div>

        {/* Add Book Section */}
        <div className="mb-6">
          <BookForm onAddBook={handleAdd} />
        </div>

        {/* Books Display Section */}
        <div>
          <h2 className="text-2xl font-bold text-slate-900 mb-4">
            Books ({filteredBooks.length})
          </h2>

          {filteredBooks.length === 0 ? (
            <Card className="shadow-lg">
              <CardContent className="py-12 text-center">
                <p className="text-slate-500 text-lg">
                  {books.length === 0
                    ? "No books in your library yet. Add one to get started!"
                    : "No books match your search. Try a different query."}
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {filteredBooks.map((book) => (
                <BookCard
                  key={book.id}
                  book={book}
                  onEdit={handleEdit}
                  onRemove={handleRemove}
                  onSaveEdit={handleSaveEdit}
                  onCancelEdit={handleCancelEdit}
                  isEditing={editingId === book.id}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
