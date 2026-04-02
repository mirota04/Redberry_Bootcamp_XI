import Head from "next/head";
import Image from "next/image";

export default function HomePage() {
  return (
    <>
      <Head>
        <title>Home — Redberry Bootcamp XI</title>
        <meta
          name="description"
          content="Next.js frontend with Pages Router file-based routes."
        />
      </Head>

      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-4">
          <p className="text-sm font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
            Pages router
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Welcome home
          </h1>
          <p className="max-w-2xl text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
            This route is rendered from{" "}
            <code className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-sm dark:bg-zinc-900">
              pages/index.tsx
            </code>{" "}
            and maps to{" "}
            <code className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-sm dark:bg-zinc-900">
              /
            </code>
            .
          </p>
        </div>

        <div className="flex items-center gap-4">
          <Image
            className="dark:invert"
            src="/next.svg"
            alt="Next.js logo"
            width={100}
            height={20}
            priority
          />
        </div>

        <ul className="list-inside list-disc space-y-2 text-zinc-600 dark:text-zinc-400">
          <li>
            <span className="font-medium text-foreground">About</span> —{" "}
            <code className="font-mono text-sm">pages/about.tsx</code> →{" "}
            <code className="font-mono text-sm">/about</code>
          </li>
          <li>
            <span className="font-medium text-foreground">Sample API</span> —{" "}
            <code className="font-mono text-sm">pages/api/hello.ts</code> →{" "}
            <code className="font-mono text-sm">/api/hello</code>
          </li>
        </ul>
      </div>
    </>
  );
}
