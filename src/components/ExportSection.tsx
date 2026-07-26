import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Book, CATEGORIES } from "@/lib/bookStore";
import { downloadTextFile, formatAllShelvesExport, formatShelfExport } from "@/lib/exportBooks";

interface ExportSectionProps {
  books: Book[];
}

export function ExportSection({ books }: ExportSectionProps) {
  const handleExportShelf = (shelfNumber: number) => {
    downloadTextFile(`ארון-${shelfNumber}.txt`, formatShelfExport(shelfNumber, books));
  };

  const handleExportAll = () => {
    downloadTextFile("כל-הארונות.txt", formatAllShelvesExport(books));
  };

  return (
    <div className="rounded-xl border border-border bg-card p-4 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-lg font-semibold text-foreground">ייצוא נתונים</h3>
        <Button type="button" onClick={handleExportAll} className="gap-2">
          <Download className="h-4 w-4" />
          ייצוא כל הארונות
        </Button>
      </div>

      <div className="space-y-4">
        {CATEGORIES.map((cat) => (
          <div key={cat.name}>
            <p className="mb-2 text-sm font-medium text-primary">{cat.name}</p>
            <div className="flex flex-wrap gap-2">
              {cat.bookshelves.map((n) => (
                <Button
                  key={n}
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => handleExportShelf(n)}
                  className="gap-1.5"
                >
                  <Download className="h-3.5 w-3.5" />
                  ארון {n}
                </Button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
