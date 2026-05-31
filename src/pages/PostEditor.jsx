import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { supabase } from "../lib/supabase";
import { useAuth } from "../context/AuthContext";

const tagOptions = ["#databases", "#networking", "#algorithms", "#os", "#web"];

export default function PostEditor() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const isNew = id === "new";

  const [title, setTitle] = useState("");
  const [tag, setTag] = useState("#databases");
  const [excerpt, setExcerpt] = useState("");
  const [readTime, setReadTime] = useState("");
  const [body, setBody] = useState("");
  const [coverImage, setCoverImage] = useState("");
  const [moduleId, setModuleId] = useState("");
  const [modules, setModules] = useState([]);
  const [loading, setLoading] = useState(!isNew);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    supabase.from("modules").select("id, title").order("title").then(({ data }) => {
      setModules(data ?? []);
    });
  }, []);

  useEffect(() => {
    if (isNew) return;
    supabase
      .from("posts")
      .select("*")
      .eq("id", id)
      .single()
      .then(({ data, error }) => {
        if (error) { setError(error.message); setLoading(false); return; }
        setTitle(data.title ?? "");
        setTag(data.tag ?? "#databases");
        setExcerpt(data.excerpt ?? "");
        setReadTime(data.read_time ?? "");
        setModuleId(data.module_id ?? "");
        setCoverImage(data.cover_image ?? "");
        const flat = Array.isArray(data.body)
          ? data.body.map((b) => b.text ?? "").join("\n\n")
          : "";
        setBody(flat);
        setLoading(false);
      });
  }, [id, isNew]);

  const buildBodyBlocks = (raw) =>
    raw
      .split(/\n\n+/)
      .filter(Boolean)
      .map((p) => ({ type: "p", text: p.trim() }));

  const handleSave = async () => {
    setSaving(true);
    setError(null);

    const payload = {
      title,
      tag,
      excerpt,
      read_time: readTime,
      body: buildBodyBlocks(body),
      author_id: user.id,
      module_id: moduleId || null,
      cover_image: coverImage.trim() || null,
    };

    const { error } = isNew
      ? await supabase.from("posts").insert(payload)
      : await supabase.from("posts").update(payload).eq("id", id);

    if (error) setError(error.message);
    else { setSaved(true); setTimeout(() => setSaved(false), 2000); }
    setSaving(false);
  };

  const handlePublish = async () => {
    await handleSave();
    navigate("/admin");
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0a0a0f]">
        <span className="font-label-caps text-label-caps text-text-muted animate-pulse">Loading post...</span>
      </div>
    );
  }

  const wordCount = body.split(/\s+/).filter(Boolean).length;

  return (
    <div className="font-body-md text-body-md antialiased min-h-screen flex flex-col bg-[#0a0a0f] text-on-background">
      {/* Nav */}
      <nav className="bg-surface/80 backdrop-blur-xl fixed top-0 w-full z-50 border-b border-border-subtle shadow-sm">
        <div className="flex justify-between items-center h-16 px-margin-desktop max-w-container-max mx-auto">
          <Link
            to="/admin"
            className="flex items-center gap-2 font-label-caps text-label-caps text-text-muted hover:text-primary transition-colors"
          >
            <span className="material-symbols-outlined text-[16px]">arrow_back</span>
            Dashboard
          </Link>
          <div className="font-display-lg text-display-lg tracking-tighter text-on-surface !text-xl font-['Inter']">
            {isNew ? "New Post" : "Edit Post"}
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={handleSave}
              disabled={saving}
              className="font-label-caps text-label-caps px-4 py-2 border border-border-subtle rounded text-on-surface hover:border-primary hover:text-primary transition-all disabled:opacity-50"
            >
              {saved ? "✓ Saved" : saving ? "Saving..." : "Save Draft"}
            </button>
            <button
              onClick={handlePublish}
              disabled={saving || !title.trim()}
              className="font-label-caps text-label-caps px-4 py-2 bg-primary-container text-on-primary-container rounded hover:bg-inverse-primary transition-colors shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] active:scale-[0.98] disabled:opacity-50"
            >
              Publish
            </button>
          </div>
        </div>
      </nav>

      <main className="flex-grow pt-[104px] pb-12 px-margin-mobile md:px-margin-desktop max-w-[900px] mx-auto w-full">
        {error && (
          <div className="mb-6 px-4 py-3 rounded bg-error-container/30 border border-error/30">
            <p className="font-body-md text-error text-sm">{error}</p>
          </div>
        )}

        <div className="flex flex-col gap-8">
          {/* Meta */}
          <div className="flex flex-wrap gap-4">
            <div className="flex flex-col gap-1.5 flex-1 min-w-[140px]">
              <label className="font-label-caps text-label-caps text-text-muted">Tag</label>
              <select
                value={tag}
                onChange={(e) => setTag(e.target.value)}
                className="bg-surface-elevated border border-border-subtle rounded px-3 py-2 font-code-sm text-code-sm text-primary focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-all"
              >
                {tagOptions.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div className="flex flex-col gap-1.5 flex-1 min-w-[140px]">
              <label className="font-label-caps text-label-caps text-text-muted">Module</label>
              <select
                value={moduleId}
                onChange={(e) => setModuleId(e.target.value)}
                className="bg-surface-elevated border border-border-subtle rounded px-3 py-2 font-code-sm text-code-sm text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-all"
              >
                <option value="">— No module —</option>
                {modules.map((m) => (
                  <option key={m.id} value={m.id}>{m.title}</option>
                ))}
              </select>
            </div>
            <div className="flex flex-col gap-1.5 flex-1 min-w-[140px]">
              <label className="font-label-caps text-label-caps text-text-muted">Read Time</label>
              <input
                type="text"
                value={readTime}
                onChange={(e) => setReadTime(e.target.value)}
                placeholder="5 min read"
                className="bg-surface-elevated border border-border-subtle rounded px-3 py-2 font-label-caps text-label-caps text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-all"
              />
            </div>
          </div>

          {/* Title */}
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Post title..."
            className="bg-transparent border-b border-border-subtle focus:border-primary font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-on-surface placeholder:text-text-muted focus:outline-none transition-colors py-2"
          />

          {/* Excerpt */}
          <textarea
            value={excerpt}
            onChange={(e) => setExcerpt(e.target.value)}
            placeholder="A short description shown in the post card and header..."
            rows={2}
            className="bg-transparent border-b border-border-subtle focus:border-primary font-body-lg text-body-lg text-on-surface-variant placeholder:text-text-muted focus:outline-none transition-colors py-2 resize-none"
          />

          {/* Cover image */}
          <div className="flex flex-col gap-1.5">
            <label className="font-label-caps text-label-caps text-text-muted">Cover Image URL</label>
            <input
              type="url"
              value={coverImage}
              onChange={(e) => setCoverImage(e.target.value)}
              placeholder="https://images.unsplash.com/..."
              className="bg-transparent border-b border-border-subtle focus:border-primary font-body-md text-body-md text-on-surface placeholder:text-text-muted focus:outline-none transition-colors py-2"
            />
            {coverImage && (
              <img
                src={coverImage}
                alt="Cover preview"
                className="mt-2 rounded-lg object-cover h-40 w-full border border-border-subtle"
                onError={(e) => { e.currentTarget.style.display = "none"; }}
              />
            )}
          </div>

          {/* Body editor */}
          <div className="bg-surface-elevated border border-border-subtle rounded-xl overflow-hidden">
            <div className="flex items-center gap-1 px-4 py-3 border-b border-border-subtle bg-surface-container-low flex-wrap">
              {[
                { icon: "format_bold" }, { icon: "format_italic" },
                { icon: "format_list_bulleted" }, { icon: "code" }, { icon: "link" }, { icon: "image" },
              ].map(({ icon }) => (
                <button
                  key={icon}
                  type="button"
                  className="p-1.5 text-text-muted hover:text-primary hover:bg-primary/10 rounded transition-colors"
                >
                  <span className="material-symbols-outlined text-[20px]">{icon}</span>
                </button>
              ))}
              <span className="ml-auto font-label-caps text-label-caps text-text-muted">Markdown</span>
            </div>

            <textarea
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Write your post here. Separate paragraphs with a blank line."
              rows={20}
              className="w-full bg-transparent p-6 font-body-md text-body-md text-on-surface-variant placeholder:text-text-muted focus:outline-none resize-none"
            />

            <div className="flex items-center justify-between px-4 py-2 border-t border-border-subtle bg-surface-container-low">
              <span className="font-label-caps text-label-caps text-text-muted">{wordCount} words</span>
              <span className="font-label-caps text-label-caps text-text-muted">
                ~{Math.max(1, Math.ceil(wordCount / 200))} min read
              </span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
