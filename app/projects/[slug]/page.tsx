import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { featured, site } from "@/content/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return featured.map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = featured.find((f) => f.slug === slug);
  return p ? { title: `${p.title} | ${site.name}`, description: p.blurb } : {};
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const p = featured.find((f) => f.slug === slug);
  if (!p) notFound();

  return (
    <main className="mx-auto max-w-3xl px-5 py-12">
      <Link href="/#projects" className="text-sm text-muted hover:text-accent">
        ← cd ..
      </Link>
      <h1 className="mt-6 text-3xl font-bold">{p.title}</h1>
      <p className="mt-3 leading-7 text-muted">{p.blurb}</p>

      <ul className="mt-5 flex flex-wrap gap-1.5 text-xs">
        {p.stack.map((s) => (
          <li key={s} className="rounded border border-line bg-panel px-2 py-0.5 text-accent2">{s}</li>
        ))}
      </ul>

      <h2 className="mb-3 mt-10 text-sm text-muted">
        <span className="text-accent">$</span> cat highlights.md
      </h2>
      <ul className="list-inside list-disc space-y-2 leading-7">
        {p.highlights.map((h) => (
          <li key={h}>{h}</li>
        ))}
      </ul>

      <p className="mt-10 flex gap-4 text-sm">
        {p.live && (
          <a href={p.live} target="_blank" rel="noopener noreferrer" className="rounded border border-accent px-3 py-1.5 text-accent hover:bg-accent hover:text-bg">
            live demo ↗
          </a>
        )}
        <a
          href={`https://github.com/${site.githubUser}/${p.repo}`}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded border border-line px-3 py-1.5 text-muted hover:border-accent hover:text-accent"
        >
          source on GitHub ↗
        </a>
      </p>
    </main>
  );
}
