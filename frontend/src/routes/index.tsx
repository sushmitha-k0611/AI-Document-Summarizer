import { createFileRoute } from '@tanstack/react-router';
import { Hero } from '@/components/Hero';
import { UploadArea } from '@/components/UploadArea';
import { FeatureCard } from '@/components/FeatureCard';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Zap, Shield, Sparkles, Mail, Info } from 'lucide-react';
import { useState } from 'react';
import {  Send, CheckCircle2, MessageSquare, Github } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
export const Route = createFileRoute('/')({
  component: Index,
});

export function Index() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground transition-colors duration-300 scroll-smooth">
      <Navbar />
      
        <main className="flex-1 container mx-auto px-4 py-8 space-y-12 max-w-5xl">
  <Hero />

  {/* 1. STATS COUNTER BAR ADDED HERE */}
  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-6 px-4 text-center border border-border/50 bg-card/30 rounded-2xl backdrop-blur-sm">
    <div>
      <p className="text-2xl font-bold text-primary">100%</p>
      <p className="text-xs text-muted-foreground mt-0.5">Free & Open Source</p>
    </div>
    <div>
      <p className="text-2xl font-bold text-primary">&lt; 3s</p>
      <p className="text-xs text-muted-foreground mt-0.5">Fast AI Processing</p>
    </div>
    <div>
      <p className="text-2xl font-bold text-primary">PDF, DOCX, TXT</p>
      <p className="text-xs text-muted-foreground mt-0.5">Supported Formats</p>
    </div>
    <div>
      <p className="text-2xl font-bold text-primary">Gemini AI</p>
      <p className="text-xs text-muted-foreground mt-0.5">Powered Backend</p>
    </div>
  </div>

 
        
        {/* Document Upload Section */}
        <UploadArea />

        {/* Features Section */}
        <section id="features" className="scroll-mt-24 grid grid-cols-1 md:grid-cols-3 gap-6 pt-8">
          <FeatureCard
            icon={Zap}
            title="Fast Processing"
            description="Extract core insights from lengthy PDFs, Word documents, and text files in seconds."
          />
          <FeatureCard
            icon={Sparkles}
            title="Gemini AI Powered"
            description="Leverages modern generative AI models to provide clear Overviews, Key Points, and Conclusions."
          />
          <FeatureCard
            icon={Shield}
            title="Secure & Private"
            description="Your uploaded files are processed transiently in memory and never stored permanently."
          />
        </section>

        {/* About Section */}
        <section id="about" className="scroll-mt-24 rounded-3xl p-8 border border-border/50 bg-card/40 space-y-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-primary/10 text-primary">
              <Info className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-bold">About AI Document Summarizer</h2>
          </div>
          <p className="text-muted-foreground leading-relaxed">
            Our AI Document Summarizer uses Google's Gemini generative models to quickly convert long-form documents, research reports, and technical guides into concise, digestible key points and takeaways.
          </p>
        </section>

        {/* Contact & Support Section */}
<section id="contact" className="scroll-mt-24 rounded-3xl p-8 md:p-10 border border-border/60 bg-card/50 backdrop-blur-sm shadow-sm space-y-6">
  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border/40 pb-6">
    <div className="flex items-center gap-3">
      <div className="p-3 rounded-2xl bg-primary/10 text-primary">
        <Mail className="w-6 h-6" />
      </div>
      <div>
        <h2 className="text-2xl font-bold">Contact & Support</h2>
        <p className="text-sm text-muted-foreground">Have questions, feedback, or technical issues?</p>
      </div>
    </div>

    <div className="flex items-center gap-3">
      <a
        href="mailto:support@example.com"
        className="inline-flex items-center gap-2 text-xs font-medium px-3.5 py-2 rounded-xl border border-border bg-background hover:bg-accent transition-colors"
      >
        <MessageSquare className="w-4 h-4 text-primary" /> Email Support
      </a>
      <a
        href="https://github.com"
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center gap-2 text-xs font-medium px-3.5 py-2 rounded-xl border border-border bg-background hover:bg-accent transition-colors"
      >
        <Github className="w-4 h-4" /> GitHub
      </a>
    </div>
  </div>

  <form
    onSubmit={(e) => {
      e.preventDefault();
      toast.success("Thank you! Your message has been sent.");
    }}
    className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2"
  >
    <div className="space-y-2">
      <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Your Name</label>
      <input
        type="text"
        required
        placeholder="Sushmitha K"
        className="w-full px-4 py-2.5 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm transition-all"
      />
    </div>

    <div className="space-y-2">
      <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Email Address</label>
      <input
        type="email"
        required
        placeholder="sushmitha@example.com"
        className="w-full px-4 py-2.5 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm transition-all"
      />
    </div>

    <div className="md:col-span-2 space-y-2">
      <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Message</label>
      <textarea
        required
        rows={3}
        placeholder="How can we help you or improve document summarization?"
        className="w-full px-4 py-2.5 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm transition-all resize-none"
      />
    </div>

    <div className="md:col-span-2 flex justify-end pt-2">
      <Button type="submit" className="gap-2 px-6">
        <Send className="w-4 h-4" /> Send Message
      </Button>
    </div>
  </form>
</section>
      </main>
      <Footer />
    </div>
  );
}

export default Index;