import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";
import { PostCard } from "../components/PostCard";
import { supabase } from "../lib/supabase";

export default function ModuleDetail() {
  const { id } = useParams();
  const [mod, setMod] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchData() {
      const [{ data: modData, error: modErr }, { data: postsData, error: postsErr }] =
        await Promise.all([
          supabase.from("modules").select("*").eq("id", id).single(),
          supabase
            .from("posts")
            .select("id, title, excerpt, tag, tag_color, date:created_at, likes_count, comments_count, read_time")
            .eq("module_id", id)
            .order("created_at", { ascending: false }),
        ]);

      if (modErr) setError(modErr.message);
      else {
        setMod(modData);
        setPosts(postsData ?? []);
      }
      setLoading(false);
    }
    fetchData();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <span className="font-label-caps text-label-caps text-text-muted animate-pulse">Loading...</span>
      </div>
    );
  }

  if (error || !mod) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <p className="font-body-md text-error">{error ?? "Module not found."}</p>
      </div>
    );
  }

  return (
    <div className="bg-background text-on-background min-h-screen flex flex-col font-body-md text-body-md">
      <NavBar />

      <main className="flex-grow pt-32 pb-24 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto w-full flex flex-col gap-12">
        <div>
          <Link
            to="/modules"
            className="inline-flex items-center gap-1 font-label-caps text-label-caps text-text-muted hover:text-primary transition-colors mb-6"
          >
            <span className="material-symbols-outlined text-[16px]">arrow_back</span>
            All Modules
          </Link>
          <h1 className="font-display-lg text-display-lg text-on-background mb-3">{mod.title}</h1>
          {mod.description && (
            <p className="font-body-lg text-body-lg text-text-muted max-w-[600px]">{mod.description}</p>
          )}
        </div>

        {posts.length === 0 ? (
          <p className="text-text-muted font-body-md">No posts in this module yet.</p>
        ) : (
          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}
