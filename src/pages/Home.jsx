import { useState, useEffect } from "react";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";
import { FeaturedCard, PostCard } from "../components/PostCard";
import { supabase } from "../lib/supabase";

const filters = ["#all", "#algorithms", "#networking", "#databases", "#os"];

export default function Home() {
  const [activeFilter, setActiveFilter] = useState("#all");
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchPosts() {
      setLoading(true);
      setError(null);

      let query = supabase
        .from("posts")
        .select("id, title, excerpt, tag, tag_color, date:created_at, likes_count, comments_count, read_time")
        .order("created_at", { ascending: false });

      if (activeFilter !== "#all") {
        query = query.eq("tag", activeFilter);
      }

      const { data, error } = await query;
      if (error) setError(error.message);
      else setPosts(data ?? []);

      setLoading(false);
    }

    fetchPosts();
  }, [activeFilter]);

  const [featured, ...rest] = posts;

  return (
    <div className="bg-background text-on-background min-h-screen flex flex-col font-body-md text-body-md">
      <NavBar />

      <main className="flex-grow pt-32 pb-24 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto w-full flex flex-col gap-12">
        {/* Hero */}
        <section className="max-w-[720px] flex flex-col gap-6">
          <h1 className="font-display-lg text-display-lg text-on-background">
            Here&apos;s what I&apos;m learning this semester
          </h1>
          <p className="font-body-lg text-body-lg text-text-muted">
            A public log of my journey through advanced computer science concepts, deep diving into
            systems architecture, and building things from scratch.
          </p>
        </section>

        {/* Filter Chips */}
        <section className="flex gap-3 overflow-x-auto pb-4 hide-scrollbar snap-x">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`snap-start font-label-caps text-label-caps px-4 py-2 rounded-DEFAULT border whitespace-nowrap transition-colors duration-150 ${
                activeFilter === f
                  ? "border-primary/30 bg-primary/10 text-primary"
                  : "border-border-subtle bg-transparent text-text-muted hover:border-primary/50 hover:text-on-surface"
              }`}
            >
              {f}
            </button>
          ))}
        </section>

        {/* States */}
        {loading && (
          <div className="flex flex-col gap-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-48 rounded-xl bg-surface-elevated animate-pulse border border-border-subtle" />
            ))}
          </div>
        )}

        {error && (
          <div className="px-4 py-3 rounded bg-error-container/30 border border-error/30">
            <p className="font-body-md text-body-md text-error">{error}</p>
          </div>
        )}

        {!loading && !error && posts.length === 0 && (
          <p className="text-text-muted font-body-md">No posts in this category yet.</p>
        )}

        {!loading && !error && posts.length > 0 && (
          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
            {featured && <FeaturedCard post={featured} />}
            {rest.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </section>
        )}

        <div className="flex justify-center mt-8">
          <button className="font-label-caps text-label-caps text-on-surface border border-border-subtle px-6 py-3 rounded-DEFAULT hover:border-primary hover:text-primary transition-colors duration-150 ease-out">
            Load More Modules
          </button>
        </div>
      </main>

      <Footer />
    </div>
  );
}
