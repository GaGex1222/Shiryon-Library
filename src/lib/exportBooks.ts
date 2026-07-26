import { Book, CATEGORIES } from "./bookStore";

function sortBooks(books: Book[]): Book[] {
  return [...books].sort((a, b) => {
    if (a.shelf_level !== b.shelf_level) return a.shelf_level - b.shelf_level;
    return a.title.localeCompare(b.title, "he");
  });
}

export function formatShelfExport(shelfNumber: number, books: Book[]): string {
  const shelfBooks = sortBooks(books.filter((b) => b.bookshelf_number === shelfNumber));
  const lines = [`ארון ${shelfNumber}`, ""];

  if (shelfBooks.length === 0) {
    lines.push("(אין ספרים בארון זה)");
  } else {
    shelfBooks.forEach((book) => {
      lines.push(`${book.title} (${book.quantity})`);
      lines.push("");
    });
  }

  return lines.join("\n").trimEnd() + "\n";
}

export function formatAllShelvesExport(books: Book[]): string {
  const allShelfNumbers = CATEGORIES.flatMap((c) => [...c.bookshelves]);
  const blocks = allShelfNumbers.map((n) => formatShelfExport(n, books).trimEnd());
  return blocks.join("\n\n") + "\n";
}

export function downloadTextFile(filename: string, content: string): void {
  const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
