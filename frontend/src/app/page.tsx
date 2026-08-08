"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Dna, Microscope, Brain, ArrowRight, Activity } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Logo } from "@/components/Logo";

const features = [
  {
    icon: Dna,
    title: "Dual-Engine Transformer Architecture",
    description:
      "Coordinates ESM-2 (650M protein language model) and DNABERT-2 (117M genomic transformer) through sparse feature disentanglement and cross-fitness routing.",
  },
  {
    icon: Microscope,
    title: "Sparse Autoencoder Disentanglement",
    description:
      "PLM-SAEs isolate biophysically interpretable features from dense transformer embeddings, enabling targeted pathogenic signal amplification and noise suppression.",
  },
  {
    icon: Brain,
    title: "Low-Resource Fine-Tuning",
    description:
      "Four parameter-efficient strategies — LoRA, BitFit, Inductive Bias Head, and selective layer unfreezing — optimized for regimes with fewer than 500 annotated variants.",
  },
];

const bases = ["A", "T", "G", "C", "A", "C", "G", "T", "T", "A", "G", "C", "C", "T", "A", "G"] as const;
const baseColor: Record<string, string> = {
  A: "bg-base-a",
  T: "bg-base-t",
  G: "bg-base-g",
  C: "bg-base-c",
};

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

export default function LandingPage() {
  return (
    <div className="relative flex min-h-screen flex-col bg-background">
      <div className="basepair-track fixed inset-x-0 top-0 z-20">
        {bases.map((b, i) => (
          <span key={i} className={baseColor[b]} />
        ))}
      </div>

      <nav className="relative z-10 flex items-center justify-between border-b border-border px-6 py-4 sm:px-8">
        <Link href="/">
          <Logo />
        </Link>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Link
            href="/login"
            className="rounded-md border border-border px-4 py-2 text-sm font-medium transition-all hover:border-primary/40 hover:text-primary"
          >
            Sign In
          </Link>
          <Link
            href="/login?register=true"
            className="rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-all hover:opacity-90"
          >
            Get Started
          </Link>
        </div>
      </nav>

      <main className="relative z-10 flex flex-1 flex-col items-center px-6 py-16 sm:py-20">
        <div className="grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1fr_1fr]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 font-mono text-xs font-medium text-primary">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              chr17:7,676,154 &middot; TP53 &middot; build GRCh38
            </div>

            <h1 className="max-w-xl text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
              Genomic and Proteomic <span className="text-primary">Variant Effect</span> Prediction
            </h1>

            <p className="mt-6 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
              A dual-engine transformer optimization framework combining ESM-2 and DNABERT-2
              with sparse autoencoder disentanglement and differentiable cross-fitness routing
              for somatic mutation pathogenicity classification.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                href="/predict"
                className="group inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-all hover:opacity-90"
              >
                Predict Variant
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/login"
                className="rounded-md border border-border px-6 py-3 text-sm font-medium text-muted-foreground transition-all hover:border-primary/40 hover:text-foreground"
              >
                View Documentation
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="relative overflow-hidden rounded-2xl border border-border"
          >
            <Image
              src="/images/dna-helix.jpg"
              alt="Rendered DNA double helix representing a genomic sequence"
              width={900}
              height={600}
              priority
              className="h-72 w-full object-cover sm:h-[420px]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 rounded-lg border border-border bg-card/90 px-4 py-3 backdrop-blur-sm">
              <p className="font-mono text-[11px] text-muted-foreground">variant.seq</p>
              <p className="truncate font-mono text-xs text-foreground">ATGGAGGAGCCGCAGTCAGATCCTAGCGTC...</p>
            </div>
          </motion.div>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="mx-auto mt-28 grid max-w-5xl gap-6 sm:grid-cols-3"
        >
          {features.map((feature) => (
            <motion.div key={feature.title} variants={item}>
              <div className="group relative flex h-full flex-col rounded-xl border border-border bg-card p-6 transition-all duration-200 hover:border-primary/40">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-md border border-primary/30 bg-primary/10 text-primary">
                  <feature.icon className="h-5 w-5" />
                </div>
                <h3 className="mb-2 text-base font-semibold">{feature.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mx-auto mt-16 grid w-full max-w-5xl gap-6 lg:grid-cols-[1.15fr_0.85fr]"
        >
          <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
            <div className="mb-4 flex items-center gap-2">
              <Activity className="h-5 w-5 text-primary" />
              <h2 className="text-lg font-semibold">Model Architecture</h2>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { name: "ESM-2-650M", role: "Protein Engine" },
                { name: "DNABERT-2", role: "Genomic Engine" },
                { name: "PLM-SAE", role: "Feature Disentanglement" },
                { name: "Cross-Fitness", role: "Pathogenicity Routing" },
              ].map((m) => (
                <div key={m.name} className="rounded-md border border-border bg-secondary/40 px-3 py-3 text-center">
                  <div className="font-mono text-xs font-semibold text-foreground">{m.name}</div>
                  <div className="mt-0.5 text-[10px] text-muted-foreground">{m.role}</div>
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs text-muted-foreground">
              Dual-engine framework with PLM-SAE sparse disentanglement and differentiable
              cross-fitness routing for calibrated pathogenicity prediction.
            </p>
          </div>
          <div className="overflow-hidden rounded-2xl border border-border">
            <Image
              src="/images/sequencer-lab.jpg"
              alt="Genomic sequencing lab used to benchmark variant calls"
              width={700}
              height={500}
              className="h-full max-h-64 w-full object-cover"
            />
          </div>
        </motion.div>
      </main>

      <footer className="relative z-10 border-t border-border px-8 py-6">
        <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
          <p className="font-mono text-xs text-muted-foreground">
            VariantScope &mdash; Dual-Engine Variant Effect Prediction Framework
          </p>
          <ThemeToggle />
        </div>
      </footer>
    </div>
  );
}
