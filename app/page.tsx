import Link from "next/link";
import AsciiPortrait from "@/components/AsciiPortrait";
import Section from "@/components/Section";
import ThemeToggle from "@/components/ThemeToggle";
import TypedText from "@/components/TypedText";
import { featured, site } from "@/content/site";
import { getRepoData } from "@/lib/github";

export default async function Home() {
  const { byName, more } = await getRepoData();

  return (
    <>
      <header className="sticky top-0 z-10 border-b border-line bg-bg/90 backdrop-blur">
        <nav className="mx-auto flex max-w-4xl items-center justify-between px-5 py-3 text-sm">
          <a href="#top" className="text-accent">
            ~/{site.name}
          </a>
          <div className="flex items-center gap-5 text-muted">
            <a href="#about" className="hover:text-accent">about</a>
            <a href="#projects" className="hover:text-accent">projects</a>
            <a href="#skills" className="hover:text-accent">skills</a>
            <a href="#contact" className="hover:text-accent">contact</a>
            <ThemeToggle />
          </div>
        </nav>
      </header>

      <main id="top" className="mx-auto max-w-4xl px-5 pb-20">
        <section className="py-16">
          <div className="rounded-lg border border-line bg-panel">
            <div className="flex items-center gap-2 border-b border-line px-4 py-2">
              <span className="h-3 w-3 rounded-full bg-red-400/80" />
              <span className="h-3 w-3 rounded-full bg-yellow-400/80" />
              <span className="h-3 w-3 rounded-full bg-green-400/80" />
              <span className="ml-3 text-xs text-muted">bash: ~/{site.name}</span>
            </div>
            <div className="flex flex-col items-center gap-6 p-5 text-sm sm:text-base md:flex-row md:items-center md:justify-between">
              <div className="w-full space-y-3 md:order-1">
                <p>
                  <span className="text-accent">$</span> whoami
                </p>
                <h1 className="text-3xl font-bold sm:text-5xl">{site.name}</h1>
                <p>
                  <span className="text-accent">$</span> cat tagline.txt
                </p>
                <p className="text-muted">
                  <TypedText text={site.tagline} />
                </p>
                <p className="pt-2">
                  <a
                    href="#projects"
                    className="mr-3 inline-block rounded border border-accent px-3 py-1.5 text-accent hover:bg-accent hover:text-bg"
                  >
                    ./view-projects
                  </a>
                  <a
                    href={`mailto:${site.email}`}
                    className="inline-block rounded border border-line px-3 py-1.5 text-muted hover:border-accent hover:text-accent"
                  >
                    ./contact-me
                  </a>
                </p>
              </div>
              <div className="shrink-0 md:order-2">
                <p className="mb-2 text-sm text-muted">
                  <span className="text-accent">$</span> cat portrait.txt
                </p>
                <AsciiPortrait />
              </div>
            </div>
          </div>
        </section>

        <Section id="about" cmd="cat about.md">
          <p className="max-w-2xl leading-7 text-fg/90">{site.about}</p>
        </Section>

        <Section id="projects" cmd="ls ~/projects --featured">
          <div className="grid gap-4 sm:grid-cols-2">
            {featured.map((p) => {
              const gh = byName.get(p.repo);
              return (
                <article
                  key={p.slug}
                  className="flex flex-col rounded-lg border border-line bg-panel p-5 transition-colors hover:border-accent"
                >
                  <h3 className="text-lg font-bold">
                    <Link href={`/projects/${p.slug}/`} className="hover:text-accent">
                      {p.title}
                    </Link>
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-6 text-muted">{p.blurb}</p>
                  <ul className="mt-3 flex flex-wrap gap-1.5 text-xs">
                    {p.stack.map((s) => (
                      <li key={s} className="rounded bg-bg px-2 py-0.5 text-accent2">{s}</li>
                    ))}
                  </ul>
                  <p className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs">
                    <Link href={`/projects/${p.slug}/`} className="text-accent hover:underline">details</Link>
                    {p.live && (
                      <a href={p.live} target="_blank" rel="noopener noreferrer" className="hover:text-accent">live ↗</a>
                    )}
                    <a
                      href={`https://github.com/${site.githubUser}/${p.repo}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-accent"
                    >
                      code ↗
                    </a>
                    {gh && gh.stars > 0 && <span className="text-muted">★ {gh.stars}</span>}
                  </p>
                </article>
              );
            })}
          </div>

          {more.length > 0 && (
            <>
              <h3 className="mb-3 mt-10 text-sm text-muted">
                <span className="text-accent">$</span> ls ~/projects --more
              </h3>
              <ul className="divide-y divide-line rounded-lg border border-line bg-panel text-sm">
                {more.map((r) => (
                  <li key={r.name} className="flex flex-wrap items-baseline gap-x-3 px-4 py-3">
                    <a
                      href={r.homepage?.startsWith("http") ? r.homepage : r.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold hover:text-accent"
                    >
                      {r.name}
                    </a>
                    {r.language && <span className="text-xs text-accent2">{r.language}</span>}
                    <span className="basis-full text-muted sm:basis-auto">{r.description}</span>
                  </li>
                ))}
              </ul>
            </>
          )}
        </Section>

        <Section id="skills" cmd="cat skills.json">
          <dl className="space-y-3 text-sm">
            {Object.entries(site.skills).map(([group, items]) => (
              <div key={group} className="flex flex-col gap-1 sm:flex-row sm:gap-4">
                <dt className="w-40 shrink-0 text-accent">{group}</dt>
                <dd className="text-muted">{items.join(" · ")}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="contact" cmd="echo $CONTACT">
          <ul className="space-y-2 text-sm">
            <li>
              email:{" "}
              <a href={`mailto:${site.email}`} className="text-accent hover:underline">{site.email}</a>
            </li>
            <li>
              github:{" "}
              <a
                href={`https://github.com/${site.githubUser}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:underline"
              >
                github.com/{site.githubUser}
              </a>
            </li>
            {site.linkedin && (
              <li>
                linkedin:{" "}
                <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">
                  {site.linkedin.replace("https://", "")}
                </a>
              </li>
            )}
          </ul>
        </Section>
      </main>

      <footer className="border-t border-line py-6 text-center text-xs text-muted">
        © {new Date().getFullYear()} {site.name}
      </footer>
    </>
  );
}
