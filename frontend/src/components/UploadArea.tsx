import { motion, AnimatePresence } from "framer-motion";
import { FileText, Loader2, Sparkles, Upload, X } from "lucide-react";
import { useCallback, useRef, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { SummaryCard } from "./SummaryCard";

const ACCEPT = ".pdf,.docx,.txt";

function formatSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(2)} MB`;
}

export function UploadArea() {
  const [file, setFile] = useState<File | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(false);
  const [summary, setSummary] = useState<string>("");
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback((f: File | null) => {
    if (!f) return;
    const ext = f.name.split(".").pop()?.toLowerCase();
    if (!["pdf", "docx", "txt"].includes(ext ?? "")) {
      toast.error("Unsupported file type. Please upload PDF, DOCX, or TXT.");
      return;
    }
    setFile(f);
    setSummary("");
    setProgress(0);
  }, []);

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    handleFile(e.dataTransfer.files?.[0] ?? null);
  };

  const generate = async () => {
    if (!file) {
      toast.error("Please select a file first.");
      return;
    }
    setLoading(true);
    setSummary("");
    setProgress(0);

    const form = new FormData();
    form.append("file", file);

    try {
      const xhr = new XMLHttpRequest();
      const resPromise = new Promise<string>((resolve, reject) => {
        xhr.open("POST", "http://localhost:8000/summarize");
        xhr.upload.onprogress = (evt) => {
          if (evt.lengthComputable) setProgress(Math.round((evt.loaded / evt.total) * 100));
        };
        xhr.onload = () => {
          if (xhr.status >= 200 && xhr.status < 300) resolve(xhr.responseText);
          else reject(new Error(`Request failed: ${xhr.status}`));
        };
        xhr.onerror = () => reject(new Error("Network error"));
        xhr.send(form);
      });

      const text = await resPromise;
      const json = JSON.parse(text);
      setSummary(json.summary ?? "");
      toast.success("Summary generated!");
    } catch (err) {
      console.error(err);
      toast.error("Failed to generate summary. Is the API running?");
    } finally {
      setLoading(false);
      setProgress(100);
    }
  };

  const clearAll = () => {
    setFile(null);
    setSummary("");
    setProgress(0);
    if (inputRef.current) inputRef.current.value = "";
  };

  return (
    
    <section className="px-4 pb-16">
      
      <div className="max-w-4xl mx-auto space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass rounded-3xl p-6 md:p-8"
        >
        
          <div className="flex items-center justify-center gap-2 pt-2 text-xs text-muted-foreground">
  <span>Don't have a file ready?</span>
  <button
    type="button"
    onClick={() => {
      const sampleBlob = new Blob([
        "Artificial Intelligence (AI) and Machine Learning (ML) are transforming modern software engineering. By automating repetitive tasks, predicting user needs, and processing unstructured data, generative AI enables developers to build smarter applications. This project leverages Google's Gemini models to extract concise key points and action items from complex text documents."
      ], { type: 'text/plain' });
      const sampleFile = new File([sampleBlob], "sample-ai-report.txt", { type: "text/plain" });
      handleFile(sampleFile);
    }}
    className="text-primary underline font-medium hover:text-primary/80"
  >
    Try with a sample document
  </button>
</div>

          <div
            onDragOver={(e) => {
              e.preventDefault();
              setDragOver(true);
            }}
            onDragLeave={() => setDragOver(false)}
            onDrop={onDrop}
            onClick={() => inputRef.current?.click()}
            className={`cursor-pointer rounded-2xl border-2 border-dashed transition-all p-8 md:p-12 text-center ${
              dragOver
                ? "border-primary bg-primary/5 scale-[1.01]"
                : "border-border hover:border-primary/60 hover:bg-foreground/5"
            }`}
          >
            
            <input
              ref={inputRef}
              type="file"
              accept={ACCEPT}
              className="hidden"
              onChange={(e) => handleFile(e.target.files?.[0] ?? null)}
            />
            <motion.div
              animate={{ y: dragOver ? -6 : 0 }}
              className="mx-auto w-16 h-16 rounded-2xl gradient-brand flex items-center justify-center shadow-lg mb-4"
            >
              <Upload className="h-8 w-8" />
            </motion.div>
            <h3 className="text-lg font-semibold">
              {dragOver ? "Drop it here" : "Drag & drop your document"}
            </h3>
            <p className="text-sm text-muted-foreground mt-1">
              or click to browse — PDF, DOCX, TXT
            </p>
          </div>

          <AnimatePresence>
            {file && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-5"
              >
                <div className="flex items-center justify-between glass rounded-xl p-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="p-2 rounded-lg gradient-brand shrink-0">
                      <FileText className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-medium truncate">{file.name}</p>
                      <p className="text-xs text-muted-foreground">{formatSize(file.size)}</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="icon" onClick={clearAll} aria-label="Remove file">
                    <X className="h-4 w-4" />
                  </Button>
                </div>
                {(loading || progress > 0) && (
                  <div className="mt-3">
                    <Progress value={progress} />
                    <p className="text-xs text-muted-foreground mt-1 text-right">{progress}%</p>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <Button
              onClick={generate}
              disabled={!file || loading}
              className="flex-1 h-12 text-base gradient-brand shadow-md hover:shadow-lg hover:scale-[1.02] transition-all disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Generating…
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-5 w-5" /> Generate Summary
                </>
              )}
            </Button>
            {(file || summary) && (
              <Button variant="outline" onClick={clearAll} className="h-12">
                Clear
              </Button>
            )}
          </div>
        </motion.div>

        <AnimatePresence>
          {loading && !summary && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="glass rounded-3xl p-10 text-center"
            >
              <Loader2 className="h-10 w-10 animate-spin mx-auto text-primary" />
              <p className="mt-4 text-muted-foreground">AI is reading your document…</p>
            </motion.div>
          )}
        </AnimatePresence>

        {summary && <SummaryCard summary={summary} onClear={() => setSummary("")} fileName={file?.name} />}
      </div>
    </section>
  );
}
