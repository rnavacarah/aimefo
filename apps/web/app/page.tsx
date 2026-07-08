import Link from "next/link";

const V1_FEATURES = [
  "Upload meeting transcript (TXT, PDF, DOC, DOCX)",
  "Upload questionnaire (DOC, DOCX)",
  "Upload supporting documents",
  "Custom AI instructions",
  "AI-powered field extraction",
  "Download completed DOCX",
  "Download structured JSON",
  "Per-field confidence scores",
];

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-neutral-900">
      <main className="mx-auto max-w-3xl px-6 py-16">
        <header className="mb-16 text-center">
          <p className="mb-3 text-sm font-medium uppercase tracking-widest text-blue-600">
            V1 · In Development
          </p>
          <h1 className="mb-4 text-4xl font-semibold tracking-tight sm:text-5xl">
            Aimefo
          </h1>
          <p className="mx-auto max-w-xl text-lg text-neutral-600">
            Privacy-first AI that turns meeting transcripts into completed
            questionnaires — no manual data entry.
          </p>
        </header>

        <section className="mb-12 rounded-2xl border border-neutral-200 bg-neutral-50 p-8">
          <h2 className="mb-4 text-xl font-semibold">V1 Features</h2>
          <ul className="space-y-2 text-neutral-700">
            {V1_FEATURES.map((feature) => (
              <li key={feature} className="flex items-start gap-2">
                <span className="mt-1 text-green-600" aria-hidden="true">
                  ✓
                </span>
                {feature}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-neutral-500">
            Build plan:{" "}
            <Link
              href="https://github.com/rnavacarah/aimefo/blob/main/docs/V1_FEATURES.md"
              className="text-blue-600 underline"
            >
              docs/V1_FEATURES.md
            </Link>
          </p>
        </section>

        <section className="mb-12 rounded-2xl border border-neutral-200 p-8">
          <h2 className="mb-2 text-xl font-semibold">Privacy First</h2>
          <p className="text-neutral-600">
            No unnecessary data storage. Files are deleted immediately after
            processing. No analytics on your documents.
          </p>
        </section>

        <section className="rounded-2xl border border-dashed border-neutral-300 p-8 text-center text-neutral-500">
          <p className="mb-2 font-medium text-neutral-700">
            Upload &amp; Generate — Coming Soon
          </p>
          <p className="text-sm">
            See{" "}
            <code className="rounded bg-neutral-100 px-1.5 py-0.5 text-xs">
              docs/V1_FEATURES.md
            </code>{" "}
            for the phased build plan.
          </p>
        </section>
      </main>

      <footer className="border-t border-neutral-200 py-8 text-center text-sm text-neutral-500">
        <p>Aimefo v0.1.0 · Privacy-first · No auth (MVP)</p>
      </footer>
    </div>
  );
}
