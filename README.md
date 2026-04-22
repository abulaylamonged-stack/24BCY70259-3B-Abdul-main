📚 Library Management System

A simple web app to manage books using Next.js, React, TypeScript, and Tailwind CSS.

✨ Features

🔍 Search books by title or author

➕ Add books (title & author)

✏️ Edit books

❌ Remove books

💾 Auto save using browser localStorage (data stays after refresh)

⚙️ Installation
npm install
# or
pnpm install
# or
yarn install

▶️ Run the App
pnpm dev


Open 👉 http://localhost:3001

🧠 How It Works
Add Book

Enter title and author

Click Add Book

Book appears in the list

Search Book

Type in search box

Matches title or author

Empty search shows all books

Edit Book

Click Edit

Change title/author

Click Save or Cancel

Remove Book

Click Remove

Book is deleted instantly

💾 Data Storage

Uses browser localStorage

Books are saved automatically

Data stays after refresh or reopening browser

No backend needed

📘 Book Format
type Book = {
  id: number;
  title: string;
  author: string;
};

🧩 Technologies Used

Next.js

React

TypeScript

Tailwind CSS

shadcn/ui

🚀 Build Project
pnpm build
pnpm start

📄 License

Free to use for learning and education.

Name of the student: Abdul
UID: 24BCY70259
EXP: 3b 