import NavBar from "../components/NavBar";
import Footer from "../components/Footer";

const tags = [
  "Software Engineering",
  "CST, RUB",
  "Bhutan",
  "React",
  "Next.js",
  "TypeScript",
  "Full Stack",
];

export default function About() {
  return (
    <div className="bg-background text-on-background min-h-screen flex flex-col font-body-md text-body-md">
      <NavBar />

      <main className="flex-grow pt-32 pb-24 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto w-full">
        <div className="max-w-[680px] flex flex-col gap-12">

          {/* Identity */}
          <section className="flex flex-col gap-4">
            <div className="w-16 h-16 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center">
              <span className="font-display-lg text-display-lg text-primary !text-2xl">N</span>
            </div>
            <div>
              <h1 className="font-display-lg text-display-lg text-on-background mb-1">
                Namgyel Wangchuk
              </h1>
              <p className="font-headline-md text-headline-md text-text-muted">Software Engineer</p>
            </div>
          </section>

          {/* Bio */}
          <section>
            <p className="font-body-lg text-body-lg text-text-muted leading-relaxed">
              Passionate software engineer focused on building scalable applications and documenting
              technical insights. Currently pursuing a degree in Software Engineering at the College
              of Science and Technology, Royal University of Bhutan.
            </p>
          </section>

          {/* Tags */}
          <section className="flex flex-wrap gap-2">
            {tags.map((t) => (
              <span
                key={t}
                className="font-label-caps text-label-caps px-3 py-1.5 rounded-DEFAULT border border-border-subtle bg-surface-elevated text-text-muted"
              >
                {t}
              </span>
            ))}
          </section>

          {/* Links */}
          <section className="flex flex-col gap-3 pt-4 border-t border-border-subtle">
            <a
              href="https://github.com/NamgyelHuk708"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 font-label-caps text-label-caps text-text-muted hover:text-primary transition-colors group"
            >
              <span className="material-symbols-outlined text-[20px] group-hover:text-primary transition-colors">code</span>
              GitHub — NamgyelHuk708
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 font-label-caps text-label-caps text-text-muted hover:text-primary transition-colors group"
            >
              <span className="material-symbols-outlined text-[20px] group-hover:text-primary transition-colors">person</span>
              LinkedIn
            </a>
          </section>

        </div>
      </main>

      <Footer />
    </div>
  );
}
