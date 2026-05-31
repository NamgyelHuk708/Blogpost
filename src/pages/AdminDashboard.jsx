import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [modules, setModules] = useState([]);
  const [newModTitle, setNewModTitle] = useState("");
  const [newModDesc, setNewModDesc] = useState("");
  const [modSaving, setModSaving] = useState(false);

  useEffect(() => {
    async function fetchAll() {
      const [{ data: postsData, error: postsErr }, { data: modsData }] = await Promise.all([
        supabase.from("posts").select("id, title, tag, created_at").order("created_at", { ascending: false }),
        supabase.from("modules").select("id, title, description, posts(count)").order("created_at", { ascending: false }),
      ]);
      if (postsErr) setError(postsErr.message);
      else setPosts(postsData ?? []);
      setModules(modsData ?? []);
      setLoading(false);
    }
    fetchAll();
  }, []);

  const handleDelete = async (id) => {
    if (!confirm("Delete this post? This cannot be undone.")) return;
    const { error } = await supabase.from("posts").delete().eq("id", id);
    if (error) alert(error.message);
    else setPosts((prev) => prev.filter((p) => p.id !== id));
  };

  const handleCreateModule = async (e) => {
    e.preventDefault();
    if (!newModTitle.trim()) return;
    setModSaving(true);
    const { data, error } = await supabase
      .from("modules")
      .insert({ title: newModTitle.trim(), description: newModDesc.trim() || null })
      .select("id, title, description, posts(count)")
      .single();
    if (error) alert(error.message);
    else { setModules((prev) => [data, ...prev]); setNewModTitle(""); setNewModDesc(""); }
    setModSaving(false);
  };

  const handleDeleteModule = async (id) => {
    if (!confirm("Delete this module? Posts inside will become unassigned.")) return;
    const { error } = await supabase.from("modules").delete().eq("id", id);
    if (error) alert(error.message);
    else setModules((prev) => prev.filter((m) => m.id !== id));
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/login");
  };

  return (
    <div className="font-body-md text-body-md antialiased min-h-screen flex flex-col bg-[#0a0a0f] text-on-background">
      {/* Nav */}
      <nav className="bg-surface/80 backdrop-blur-xl fixed top-0 w-full z-50 border-b border-border-subtle shadow-sm">
        <div className="flex justify-between items-center h-16 px-margin-desktop max-w-container-max mx-auto">
          <Link
            to="/"
            className="font-display-lg text-display-lg tracking-tighter text-on-surface !text-2xl font-['Inter']"
          >
            Namgyel&apos;s Blog
          </Link>
          <div className="hidden md:flex gap-gutter items-center">
            <Link to="/" className="font-label-caps text-label-caps text-text-muted hover:text-primary transition-colors">Articles</Link>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={handleLogout}
              className="font-label-caps text-label-caps text-text-muted hover:text-error transition-colors"
            >
              Logout
            </button>
          </div>
        </div>
      </nav>

      <main className="flex-grow pt-[104px] pb-12 px-margin-desktop max-w-container-max mx-auto w-full">
        <div className="flex justify-between items-end mb-12 border-b border-border-subtle pb-6">
          <div>
            <h1 className="font-display-lg text-display-lg text-on-surface mb-2">Dashboard</h1>
            <p className="font-body-md text-body-md text-text-muted">Manage your articles and modules.</p>
          </div>
          <button
            onClick={() => navigate("/admin/edit/new")}
            className="bg-primary-container text-on-primary-container font-label-caps text-label-caps px-6 py-3 rounded flex items-center gap-2 hover:bg-inverse-primary transition-colors active:scale-[0.98] shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]"
          >
            <span className="material-symbols-outlined text-sm">add</span>
            New Post
          </button>
        </div>

        {error && (
          <div className="mb-6 px-4 py-3 rounded bg-error-container/30 border border-error/30">
            <p className="font-body-md text-error">{error}</p>
          </div>
        )}

        <div className="bg-surface-elevated border border-border-subtle rounded-xl overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-border-subtle bg-surface-container-low">
                <th className="py-4 px-6 font-label-caps text-label-caps text-text-muted w-1/2">Title</th>
                <th className="py-4 px-6 font-label-caps text-label-caps text-text-muted">Tag</th>
                <th className="py-4 px-6 font-label-caps text-label-caps text-text-muted">Date</th>
                <th className="py-4 px-6 font-label-caps text-label-caps text-text-muted text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="font-body-md text-body-md text-on-surface">
              {loading ? (
                [...Array(3)].map((_, i) => (
                  <tr key={i} className="border-b border-border-subtle">
                    <td colSpan={4} className="py-4 px-6">
                      <div className="h-5 rounded bg-surface-container animate-pulse w-3/4" />
                    </td>
                  </tr>
                ))
              ) : posts.length === 0 ? (
                <tr>
                  <td colSpan={4} className="py-16 text-center text-text-muted font-body-md">
                    No posts yet.{" "}
                    <button onClick={() => navigate("/admin/edit/new")} className="text-primary hover:underline">
                      Create your first post →
                    </button>
                  </td>
                </tr>
              ) : (
                posts.map((post) => (
                  <tr key={post.id} className="border-b border-border-subtle hover:bg-surface-container transition-colors group">
                    <td className="py-4 px-6 font-body-lg text-body-lg">{post.title}</td>
                    <td className="py-4 px-6">
                      <span className="bg-primary/10 border border-primary/20 text-primary font-label-caps text-label-caps px-2 py-1 rounded">
                        {post.tag}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-text-muted">
                      {new Date(post.created_at).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                    </td>
                    <td className="py-4 px-6 text-right">
                      <div className="flex justify-end gap-4 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => navigate(`/admin/edit/${post.id}`)}
                          className="text-text-muted hover:text-primary transition-colors"
                        >
                          <span className="material-symbols-outlined text-lg">edit</span>
                        </button>
                        <button
                          onClick={() => handleDelete(post.id)}
                          className="text-text-muted hover:text-error transition-colors"
                        >
                          <span className="material-symbols-outlined text-lg">delete</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        {/* Modules */}
        <div className="mt-16">
          <div className="flex justify-between items-end mb-8 border-b border-border-subtle pb-6">
            <div>
              <h2 className="font-headline-md text-headline-md text-on-surface mb-1">Modules</h2>
              <p className="font-body-md text-body-md text-text-muted">Group posts into topic collections.</p>
            </div>
          </div>

          {/* Create module form */}
          <form onSubmit={handleCreateModule} className="bg-surface-elevated border border-border-subtle rounded-xl p-6 mb-8 flex flex-col gap-4">
            <h3 className="font-label-caps text-label-caps text-text-muted">New Module</h3>
            <div className="flex flex-col md:flex-row gap-4">
              <input
                type="text"
                value={newModTitle}
                onChange={(e) => setNewModTitle(e.target.value)}
                placeholder="Module title..."
                required
                className="flex-1 bg-surface-container border border-border-subtle rounded px-3 py-2 font-body-md text-body-md text-on-surface placeholder:text-text-muted focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-all"
              />
              <input
                type="text"
                value={newModDesc}
                onChange={(e) => setNewModDesc(e.target.value)}
                placeholder="Short description (optional)"
                className="flex-1 bg-surface-container border border-border-subtle rounded px-3 py-2 font-body-md text-body-md text-on-surface placeholder:text-text-muted focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-all"
              />
              <button
                type="submit"
                disabled={modSaving || !newModTitle.trim()}
                className="bg-primary-container text-on-primary-container font-label-caps text-label-caps px-5 py-2 rounded hover:bg-inverse-primary transition-colors disabled:opacity-50 active:scale-[0.98] whitespace-nowrap"
              >
                {modSaving ? "Creating..." : "Create Module"}
              </button>
            </div>
          </form>

          {modules.length === 0 ? (
            <p className="text-text-muted font-body-md text-center py-8">No modules yet. Create one above.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
              {modules.map((mod) => {
                const postCount = mod.posts?.[0]?.count ?? 0;
                return (
                  <div
                    key={mod.id}
                    className="group flex flex-col gap-3 p-5 bg-surface-elevated border border-border-subtle rounded-xl hover:border-primary/40 transition-all"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-headline-md text-headline-md text-on-surface">{mod.title}</h3>
                      <button
                        onClick={() => handleDeleteModule(mod.id)}
                        className="text-text-muted hover:text-error transition-colors opacity-0 group-hover:opacity-100 flex-shrink-0"
                      >
                        <span className="material-symbols-outlined text-lg">delete</span>
                      </button>
                    </div>
                    {mod.description && (
                      <p className="font-body-md text-body-md text-text-muted text-sm">{mod.description}</p>
                    )}
                    <span className="font-label-caps text-label-caps text-text-muted mt-auto pt-2 border-t border-border-subtle">
                      {postCount} {postCount === 1 ? "post" : "posts"}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
