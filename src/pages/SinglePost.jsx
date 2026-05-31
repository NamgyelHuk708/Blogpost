import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";
import CommentSection from "../components/CommentSection";
import { supabase } from "../lib/supabase";
import { useAuth } from "../context/AuthContext";

function CodeBlock({ lang, text }) {
  const copy = () => navigator.clipboard.writeText(text);
  return (
    <div className="bg-surface-elevated border border-border-subtle rounded-lg overflow-hidden my-8">
      <div className="flex items-center justify-between px-4 py-2 bg-surface-container-high border-b border-border-subtle">
        <span className="font-label-caps text-label-caps text-text-muted">{lang}</span>
        <button onClick={copy} className="text-text-muted hover:text-primary transition-colors flex items-center">
          <span className="material-symbols-outlined text-[16px]">content_copy</span>
        </button>
      </div>
      <div className="p-4 overflow-x-auto">
        <pre className="font-code-sm text-code-sm text-on-surface"><code>{text}</code></pre>
      </div>
    </div>
  );
}

export default function SinglePost() {
  const { id } = useParams();
  const { user } = useAuth();
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function load() {
      setLoading(true);
      setError(null);

      const [{ data: postData, error: postErr }, { data: commentData, error: commentErr }] =
        await Promise.all([
          supabase.from("posts").select("*").eq("id", id).single(),
          supabase
            .from("comments")
            .select("*, replies:comments(id, author_name, author_id, text, created_at)")
            .eq("post_id", id)
            .is("parent_id", null)
            .order("created_at", { ascending: true }),
        ]);

      if (postErr) { setError(postErr.message); setLoading(false); return; }
      if (commentErr) console.error(commentErr.message);

      setPost(postData);
      setComments(commentData ?? []);
      setLoading(false);
    }

    load();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col bg-[#0a0a0f]">
        <NavBar />
        <main className="flex-grow pt-32 pb-24 px-margin-mobile md:px-margin-desktop w-full max-w-[720px] mx-auto space-y-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-8 rounded bg-surface-elevated animate-pulse" />
          ))}
        </main>
        <Footer />
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="min-h-screen flex flex-col bg-[#0a0a0f] text-on-background">
        <NavBar />
        <main className="flex-grow flex items-center justify-center">
          <div className="text-center">
            <p className="font-headline-md text-headline-md text-on-surface mb-4">
              {error ?? "Post not found"}
            </p>
            <Link to="/" className="font-label-caps text-label-caps text-primary hover:underline">
              ← Back to home
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const body = Array.isArray(post.body) ? post.body : [];

  return (
    <div className="antialiased min-h-screen flex flex-col font-body-md text-body-md bg-[#0a0a0f] text-on-background">
      <NavBar />

      <main className="flex-grow pt-32 pb-24 px-margin-mobile md:px-margin-desktop w-full max-w-[720px] mx-auto">
        <Link
          to="/"
          className="inline-flex items-center gap-1 font-label-caps text-label-caps text-text-muted hover:text-primary transition-colors mb-8"
        >
          <span className="material-symbols-outlined text-[16px]">arrow_back</span>
          All posts
        </Link>

        <header className="mb-12">
          <div className="flex items-center space-x-4 mb-6 flex-wrap gap-y-2">
            <span className="font-label-caps text-label-caps px-2 py-1 rounded bg-primary/10 text-primary border border-primary/20">
              {post.tag}
            </span>
            <span className="font-label-caps text-label-caps text-text-muted">
              {new Date(post.created_at).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
            </span>
            {post.read_time && (
              <span className="font-label-caps text-label-caps text-text-muted flex items-center">
                <span className="material-symbols-outlined text-[14px] mr-1">schedule</span>
                {post.read_time}
              </span>
            )}
          </div>
          <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-on-surface mb-6">
            {post.title}
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant">{post.excerpt}</p>
        </header>

        <article className="prose font-body-md text-body-md text-on-surface-variant space-y-6 mb-16">
          {body.map((block, i) => {
            if (block.type === "p")
              return <p key={i} className="leading-relaxed">{block.text}</p>;

            if (block.type === "h2")
              return <h2 key={i} className="font-headline-md text-headline-md text-on-surface mt-10 mb-2 pt-6 border-t border-border-subtle">{block.text}</h2>;

            if (block.type === "h3")
              return <h3 key={i} className="font-body-lg text-body-lg font-bold text-on-surface mt-6 mb-1">{block.text}</h3>;

            if (block.type === "ul")
              return (
                <ul key={i} className="list-disc list-outside ml-5 space-y-2">
                  {(block.items ?? []).map((item, j) => (
                    <li key={j} className="leading-relaxed">{item}</li>
                  ))}
                </ul>
              );

            if (block.type === "table")
              return (
                <div key={i} className="overflow-x-auto rounded-lg border border-border-subtle my-4">
                  <table className="w-full text-left text-sm border-collapse">
                    <thead className="bg-surface-container-low">
                      <tr>
                        {(block.headers ?? []).map((h, j) => (
                          <th key={j} className="px-4 py-3 font-label-caps text-label-caps text-text-muted border-b border-border-subtle">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {(block.rows ?? []).map((row, j) => (
                        <tr key={j} className="border-b border-border-subtle last:border-0 hover:bg-surface-elevated/50 transition-colors">
                          {row.map((cell, k) => (
                            <td key={k} className="px-4 py-3 text-on-surface-variant">{cell}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              );

            if (block.type === "code")
              return <CodeBlock key={i} lang={block.lang} text={block.text} />;

            return null;
          })}
        </article>

        <CommentSection
          postId={id}
          initialComments={comments}
          isLoggedIn={!!user}
          currentUser={user}
        />
      </main>

      <Footer />
    </div>
  );
}
