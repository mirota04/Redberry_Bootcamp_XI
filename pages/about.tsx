import Head from "next/head";

export default function AboutPage() {
  return (
    <>
      <Head>
        <title>About — Redberry Bootcamp XI</title>
        <meta name="description" content="About this Next.js frontend." />
      </Head>

      <div className="flex flex-col gap-4">
        <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          About
        </h1>
        <p className="max-w-2xl text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
          This page is served from{" "}
          <code className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-sm dark:bg-zinc-900">
            pages/about.tsx
          </code>{" "}
          at the{" "}
          <code className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-sm dark:bg-zinc-900">
            /about
          </code>{" "}
          URL. Add new files under{" "}
          <code className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-sm dark:bg-zinc-900">
            pages/
          </code>{" "}
          to create more routes.
        </p>
      </div>
    </>
  );
}
