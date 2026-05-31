import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";
import { supabase } from "../lib/supabase";

export default function Modules() {
  const [modules, setModules] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchModules() {
      const { data, error } = await supabase
        .from("modules")
        .select("id, title, description, created_at, posts(count)")
        .order("created_at", { ascending: false });
      if (error) setError(error.message);
      else setModules(data ?? []);
      setLoading(false);
    }
    fetchModules();
  }, []);

  return (
    <div className="bg-background text-on-background min-h-screen flex flex-col font-body-md text-body-md">
      <NavBar />

      <main className="flex-grow pt-32 pb-24 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto w-full flex flex-col gap-12">
        <section className="max-w-[720px] flex flex-col gap-6">
          <h1 className="font-display-lg text-display-lg text-on-background">Modules</h1>
          <p className="font-body-lg text-body-lg text-text-muted">
            Structured collections of posts grouped by topic or course.
          </p>
        </section>

        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-48 rounded-xl bg-surface-elevated animate-pulse border border-border-subtle" />
            ))}
          </div>
        )}

        {error && (
          <div className="px-4 py-3 rounded bg-error-container/30 border border-error/30">
            <p className="font-body-md text-error">{error}</p>
          </div>
        )}

        {!loading && !error && modules.length === 0 && (
          <p className="text-text-muted font-body-md">No modules yet.</p>
        )}

        {!loading && !error && modules.length > 0 && (
          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
            {modules.map((mod) => {
              const postCount = mod.posts?.[0]?.count ?? 0;
              return (
                <Link
                  key={mod.id}
                  to={`/modules/${mod.id}`}
                  className="group flex flex-col gap-4 p-6 bg-surface-elevated border border-border-subtle rounded-xl hover:border-primary/50 hover:shadow-[0_0_24px_rgba(99,102,241,0.08)] transition-all duration-200"
                >
                  <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
                    <span className="material-symbols-outlined text-primary text-[20px]">folder_open</span>
                  </div>
                  <div className="flex flex-col gap-1.5 flex-1">
                    <h2 className="font-headline-md text-headline-md text-on-surface group-hover:text-primary transition-colors">
                      {mod.title}
                    </h2>
                    {mod.description && (
                      <p className="font-body-md text-body-md text-text-muted text-sm line-clamp-2">
                        {mod.description}
                      </p>
                    )}
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-border-subtle">
                    <span className="font-label-caps text-label-caps text-text-muted">
                      {postCount} {postCount === 1 ? "post" : "posts"}
                    </span>
                    <span className="material-symbols-outlined text-text-muted group-hover:text-primary transition-colors text-[18px]">
                      arrow_forward
                    </span>
                  </div>
                </Link>
              );
            })}
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}
