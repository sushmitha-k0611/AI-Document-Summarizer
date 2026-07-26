import { FileText } from "lucide-react";

export function Footer() {
  return (
    <footer className="px-4 py-8 border-t border-border mt-10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <div className="gradient-brand p-1.5 rounded-lg">
            <FileText className="h-4 w-4" />
          </div>
          <span className="font-semibold gradient-text">AI Document Summarizer</span>
        </div>
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} AI Document Summarizer. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
