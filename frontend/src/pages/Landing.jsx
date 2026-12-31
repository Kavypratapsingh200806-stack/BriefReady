
import { useEffect, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  CircleHelp,
  FileText,
  Layers3,
  Sparkles,
  Zap,
  ClipboardCheck,
  MessageSquareText,
  ShieldCheck,
  Download,
  Workflow,
  Target,
  ScanSearch,
} from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

// BriefReady features based on actual project functionality
const features = [
  {
    icon: ScanSearch,
    title: "AI Requirement Analysis",
    description:
      "Submit an unstructured project request and let AI identify its goals, requirements, scope, and missing information.",
    number: "01",
  },
  {
    icon: MessageSquareText,
    title: "Smart Clarification",
    description:
      "Discover ambiguities and answer guided questions to make project requirements more complete and understandable.",
    number: "02",
  },
  {
    icon: ClipboardCheck,
    title: "Structured Project Briefs",
    description:
      "Transform clarified requirements into organized briefs containing scope, deliverables, constraints, timeline, and budget.",
    number: "03",
  },
  {
    icon: ShieldCheck,
    title: "Review & Approval",
    description:
      "Submit completed briefs for review, track their status, and manage the approval workflow.",
    number: "04",
  },
  {
    icon: Download,
    title: "PDF Export",
    description:
      "Download your generated project brief as a PDF and keep your project documentation ready to share.",
    number: "05",
  },
  {
    icon: Workflow,
    title: "Progress Tracking",
    description:
      "Track your project journey from initial AI analysis to clarification and final brief generation.",
    number: "06",
  },
];

// Actual BriefReady workflow
const steps = [
  {
    number: "01",
    icon: FileText,
    title: "Submit your idea",
    description:
      "Enter the client's original request, project concept, or requirements in your own words.",
  },
  {
    number: "02",
    icon: Sparkles,
    title: "Analyze with AI",
    description:
      "AI organizes the request, identifies requirements, and highlights missing information.",
  },
  {
    number: "03",
    icon: CircleHelp,
    title: "Clarify the details",
    description:
      "Answer relevant questions to resolve ambiguities and complete the project requirements.",
  },
  {
    number: "04",
    icon: ClipboardCheck,
    title: "Generate your brief",
    description:
      "Create a structured brief, edit it, export it, and submit it for review and approval.",
  },
];

// Typewriter animation
function TypewriterText({ text, speed = 35 }) {
  const [displayedText, setDisplayedText] = useState("");
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    let index = 0;

    setDisplayedText("");
    setIsComplete(false);

    const timer = setInterval(() => {
      index++;
      setDisplayedText(text.slice(0, index));

      if (index >= text.length) {
        clearInterval(timer);
        setIsComplete(true);
      }
    }, speed);

    return () => clearInterval(timer);
  }, [text, speed]);

  return (
    <span>
      {displayedText}
      <span
        className={`ml-0.5 inline-block font-semibold text-[#635bff] ${
          isComplete ? "animate-pulse" : ""
        }`}
      >
        |
      </span>
    </span>
  );
}

// Interactive-looking project analysis preview
function PreviewCard() {
  return (
    <div className="relative mx-auto w-full max-w-[510px]">
      <div className="absolute -inset-8 rounded-[40px] bg-[#635bff]/15 blur-3xl" />

      <div className="relative overflow-hidden rounded-3xl border border-neutral-200 bg-white shadow-[0_25px_90px_rgba(30,30,60,0.13)] transition duration-500 hover:-translate-y-1 hover:shadow-[0_30px_100px_rgba(99,91,255,0.17)]">

        {/* Header */}
        <div className="flex items-center justify-between border-b border-neutral-100 px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-[#635bff]">
              <Layers3 size={20} />
            </div>

            <div>
              <p className="text-sm font-bold text-neutral-900">
                BriefReady Workspace
              </p>
              <p className="text-[11px] text-neutral-400">
                Project analysis preview
              </p>
            </div>
          </div>

          <span className="flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-[10px] font-bold text-emerald-700">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Analysis ready
          </span>
        </div>

        <div className="space-y-5 p-5">

          {/* Project name */}
          <div>
            <p className="text-[10px] font-bold tracking-widest text-neutral-400 uppercase">
              Project request
            </p>
            <h3 className="mt-2 text-base font-bold text-neutral-900">
              E-commerce Website
            </h3>
            <p className="mt-1 text-xs leading-5 text-neutral-500">
              An online shopping platform with product discovery, cart, and
              secure payments.
            </p>
          </div>

          {/* AI summary */}
          <div className="rounded-2xl border border-violet-100 bg-violet-50/50 p-4">
            <div className="mb-3 flex items-center gap-2">
              <Sparkles size={15} className="text-[#635bff]" />
              <p className="text-xs font-bold text-neutral-800">
                AI-generated analysis
              </p>
            </div>

            <p className="min-h-[65px] text-xs leading-6 text-neutral-600">
              <TypewriterText
                text="Build a modern e-commerce platform with product management, customer accounts, shopping cart, and secure checkout."
              />
            </p>
          </div>

          {/* Requirements */}
          <div>
            <div className="mb-3 flex items-center justify-between">
              <p className="text-xs font-bold text-neutral-800">
                Identified requirements
              </p>
              <span className="text-[10px] font-semibold text-emerald-600">
                4 identified
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {[
                "Product catalogue",
                "User accounts",
                "Shopping cart",
                "Payment integration",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 rounded-lg border border-neutral-100 bg-neutral-50 p-2.5"
                >
                  <CheckCircle2
                    size={14}
                    className="shrink-0 text-emerald-500"
                  />
                  <span className="text-[10px] font-medium text-neutral-600">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Clarification */}
          <div className="rounded-xl border border-amber-100 bg-amber-50/70 p-4">
            <div className="flex items-center gap-2">
              <CircleHelp size={15} className="text-amber-600" />
              <p className="text-xs font-bold text-neutral-800">
                Clarification required
              </p>
              <span className="ml-auto rounded-full bg-amber-100 px-2 py-1 text-[10px] font-bold text-amber-700">
                2 questions
              </span>
            </div>

            <p className="mt-2 text-xs leading-5 text-neutral-600">
              Which payment gateway should be integrated?
            </p>
          </div>

          {/* Workflow status */}
          <div className="border-t border-neutral-100 pt-4">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-xs font-bold text-neutral-800">
                Brief generation workflow
              </p>
              <span className="text-[10px] font-semibold text-[#635bff]">
                In progress
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              {["Analysis", "Approval", "Clarification", "Brief"].map(
                (stage, index) => (
                  <div key={stage} className="min-w-0 flex-1">
                    <div
                      className={`h-1.5 rounded-full ${
                        index === 0
                          ? "bg-emerald-500"
                          : index === 1
                            ? "bg-[#635bff]"
                            : "bg-neutral-200"
                      }`}
                    />
                    <p className="mt-2 truncate text-[9px] font-medium text-neutral-400">
                      {stage}
                    </p>
                  </div>
                )
              )}
            </div>
          </div>

        </div>
      </div>

      {/* Floating badge */}
      <div className="absolute -bottom-5 -left-5 hidden items-center gap-3 rounded-2xl border border-neutral-200 bg-white px-4 py-3 shadow-xl sm:flex">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
          <Check size={18} />
        </div>

        <div>
          <p className="text-xs font-bold text-neutral-800">
            Requirements organized
          </p>
          <p className="mt-0.5 text-[10px] text-neutral-400">
            Ready for the next step
          </p>
        </div>
      </div>
    </div>
  );
}




// Landing page
export default function Landing() {
  return (
    <div className="min-h-screen overflow-hidden bg-[#fafaff]">
      <Navbar />

      <main>

        {/* HERO */}
        <section className="page-container grid min-h-[680px] items-center gap-16 py-20 lg:grid-cols-[1.05fr_0.95fr] lg:py-24">

          <div className="animate-fade-in">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#dedbff] bg-[#f1efff] px-4 py-2 text-xs font-semibold text-[#635bff]">
              <Sparkles size={14} />
              AI-powered project requirement management
            </div>

            <h1 className="font-display max-w-[670px] text-5xl leading-[1.12] font-extrabold tracking-[-2.5px] text-neutral-900 sm:text-6xl lg:text-[68px]">
              Turn project ideas into{" "}
              <span className="text-[#635bff]">
                clear, actionable briefs.
              </span>
            </h1>

            <p className="mt-7 max-w-[550px] text-base leading-8 text-neutral-500 sm:text-lg">
              BriefReady transforms vague client requests into structured
              project requirements. Analyze with AI, clarify missing details,
              generate professional briefs, and manage the review process —
              all in one workspace.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link
                to="/signup"
                className="primary-button group px-6 py-3.5"
              >
                Create your first brief
                <ArrowUpRight
                  size={17}
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>

              <a
                href="#how-it-works"
                className="secondary-button group px-6 py-3.5"
              >
                Explore the workflow
                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                />
              </a>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs font-medium text-neutral-500">
              {[
                "AI requirement analysis",
                "Guided clarification",
                "Structured project briefs",
              ].map((item) => (
                <span key={item} className="flex items-center gap-2">
                  <CheckCircle2 size={15} className="text-emerald-500" />
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="py-5">
            <PreviewCard />
          </div>
        </section>

        {/* TRUST / VALUE STRIP */}
        <section className="border-y border-neutral-200 bg-white py-7">
          <div className="page-container grid gap-6 text-center sm:grid-cols-3">
            {[
              {
                icon: Target,
                title: "Clearer requirements",
                subtitle: "Understand what needs to be built",
              },
              {
                icon: Zap,
                title: "AI-assisted workflow",
                subtitle: "Reduce manual requirement analysis",
              },
              {
                icon: ShieldCheck,
                title: "Organized approvals",
                subtitle: "Keep project documentation structured",
              },
            ].map(({ icon: Icon, title, subtitle }) => (
              <div
                key={title}
                className="flex items-center justify-center gap-3"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-[#635bff]">
                  <Icon size={19} />
                </div>
                <div className="text-left">
                  <p className="text-sm font-bold text-neutral-800">
                    {title}
                  </p>
                  <p className="mt-1 text-xs text-neutral-400">
                    {subtitle}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* PROBLEM / SOLUTION */}
        <section className="page-container py-24">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <p className="text-xs font-bold tracking-[2px] text-[#635bff] uppercase">
                The problem we solve
              </p>

              <h2 className="font-display mt-4 text-3xl font-bold leading-tight tracking-tight text-neutral-900 sm:text-4xl">
                Great projects need more than just a good idea.
              </h2>

              <p className="mt-5 text-sm leading-8 text-neutral-500 sm:text-base">
                Project requests often arrive with incomplete information,
                unclear expectations, and missing requirements. Teams spend
                valuable time trying to understand what clients actually need.
              </p>

              <p className="mt-4 text-sm leading-8 text-neutral-500 sm:text-base">
                BriefReady brings structure to that process by converting
                unorganized ideas into clear, reviewable project documentation.
              </p>
            </div>

            <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm sm:p-8">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                  <CircleHelp size={21} />
                </div>
                <div>
                  <p className="text-sm font-bold text-neutral-900">
                    Before BriefReady
                  </p>
                  <p className="text-xs text-neutral-400">
                    Unclear project requests
                  </p>
                </div>
              </div>

              <div className="my-6 space-y-3">
                {[
                  "Incomplete client requirements",
                  "Unanswered project questions",
                  "Unclear scope and deliverables",
                  "Scattered project information",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 rounded-xl bg-neutral-50 p-3"
                  >
                    <CircleHelp size={16} className="text-amber-500" />
                    <span className="text-sm text-neutral-600">{item}</span>
                  </div>
                ))}
              </div>

              <div className="mb-5 flex items-center gap-2 text-xs font-bold text-[#635bff]">
                <ArrowRight size={15} />
                TRANSFORM WITH BRIEFREADY
              </div>

              <div className="rounded-2xl border border-violet-100 bg-violet-50/70 p-4">
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={18} className="text-emerald-600" />
                  <p className="text-sm font-bold text-neutral-900">
                    Structured project brief
                  </p>
                </div>
                <p className="mt-2 text-xs leading-6 text-neutral-600">
                  Requirements, scope, deliverables, ambiguities, constraints,
                  timeline, and budget organized in one place.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FEATURES */}
        <section
          id="features"
          className="border-y border-neutral-200/70 bg-white py-24"
        >
          <div className="page-container">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-bold tracking-[2px] text-[#635bff] uppercase">
                What BriefReady offers
              </p>

              <h2 className="font-display mt-4 text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl">
                Everything from idea to approval.
              </h2>

              <p className="mt-4 text-sm leading-7 text-neutral-500 sm:text-base">
                One connected workflow to analyze, clarify, generate, and
                manage project briefs.
              </p>
            </div>

            <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {features.map(({ icon: Icon, title, description, number }) => (
                <div
                  key={title}
                  className="group rounded-2xl border border-neutral-200 bg-[#fafaff] p-7 transition duration-300 hover:-translate-y-1.5 hover:border-[#c9c4ff] hover:bg-white hover:shadow-[0_18px_45px_rgba(99,91,255,0.09)]"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#eeecff] text-[#635bff] transition duration-300 group-hover:scale-110 group-hover:bg-[#635bff] group-hover:text-white">
                      <Icon size={21} />
                    </div>

                    <span className="text-xs font-bold text-neutral-300">
                      {number}
                    </span>
                  </div>

                  <h3 className="font-display mt-6 text-lg font-bold text-neutral-900">
                    {title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-neutral-500">
                    {description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section
          id="how-it-works"
          className="page-container py-24"
        >
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold tracking-[2px] text-[#635bff] uppercase">
              How it works
            </p>

            <h2 className="font-display mt-4 text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl">
              From raw request to ready brief.
            </h2>

            <p className="mt-4 text-sm leading-7 text-neutral-500">
              A simple, guided process that helps you define project
              requirements before development starts.
            </p>
          </div>

          <div className="mt-16 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(({ number, icon: Icon, title, description }, index) => (
              <div
                key={number}
                className="group relative rounded-2xl border border-neutral-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-[#c9c4ff] hover:shadow-lg"
              >
                <div className="mb-7 flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-50 text-[#635bff] transition group-hover:bg-[#635bff] group-hover:text-white">
                    <Icon size={21} />
                  </div>

                  <span className="font-display text-2xl font-extrabold text-neutral-200">
                    {number}
                  </span>
                </div>

                <h3 className="font-display text-lg font-bold text-neutral-900">
                  {title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-neutral-500">
                  {description}
                </p>

                {index !== steps.length - 1 && (
                  <div className="absolute -right-5 top-12 z-10 hidden text-[#c9c4ff] lg:block">
                    <ArrowRight size={20} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* FINAL CTA */}
        <section
          id="about"
          className="page-container pb-24"
        >
          <div className="relative overflow-hidden rounded-3xl bg-[#17152b] px-7 py-16 text-center sm:px-14">
            <div className="absolute -left-20 -top-24 h-72 w-72 rounded-full bg-[#635bff]/25 blur-3xl" />
            <div className="absolute -bottom-28 -right-16 h-72 w-72 rounded-full bg-violet-400/20 blur-3xl" />

            <div className="relative">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-violet-200">
                <Zap size={25} />
              </div>

              <h2 className="font-display mx-auto mt-6 max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Every successful project starts with a clear brief.
              </h2>

              <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-neutral-300 sm:text-base">
                Bring your project idea. Let BriefReady organize the
                requirements, resolve uncertainties, and help you create a
                brief your team can act on.
              </p>

              <Link
                to="/signup"
                className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-neutral-900 transition duration-300 hover:-translate-y-1 hover:bg-violet-100"
              >
                Get started with BriefReady
                <ArrowUpRight size={17} />
              </Link>

              <p className="mt-4 text-xs text-neutral-400">
                Your next project starts with clarity.
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-neutral-200 bg-white py-8">
        <div className="page-container flex flex-col items-center justify-between gap-4 sm:flex-row">
          <Link to="/" className="font-display text-lg font-extrabold text-neutral-800">
            BriefReady<span className="text-[#635bff]">.</span>
          </Link>

          <span className="text-xs text-neutral-400">
            Turn project uncertainty into clarity.
          </span>

          <span className="text-xs text-neutral-400">
            © 2026 BriefReady. All rights reserved.
          </span>
        </div>
      </footer>
    </div>
  );
}
