import { useState } from "react";
import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import { supabase } from "../lib/supabase";

function Avatar({ initials }) {
  return (
    <div className="w-10 h-10 rounded-full bg-surface-container-high border border-border-subtle flex items-center justify-center font-label-caps text-label-caps text-primary flex-shrink-0">
      {initials}
    </div>
  );
}
Avatar.propTypes = { initials: PropTypes.string.isRequired };

function Comment({ comment, isReply = false }) {
  const initials = (comment.author_name ?? "?")
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
  const time = new Date(comment.created_at).toLocaleDateString("en-US", {
    month: "short", day: "numeric",
  });

  return (
    <div
      className={`flex space-x-4 p-4 rounded-lg hover:bg-surface-elevated/50 transition-colors border border-transparent hover:border-border-subtle ${
        isReply ? "ml-8" : ""
      }`}
    >
      <Avatar initials={initials} />
      <div className="flex-1">
        <div className="flex items-baseline space-x-2 mb-1 flex-wrap gap-y-1">
          <span className="font-body-md font-bold text-on-surface">{comment.author_name ?? "Anonymous"}</span>
          <span className="font-label-caps text-label-caps text-text-muted text-[10px]">{time}</span>
        </div>
        <p className="font-body-md text-on-surface-variant text-sm">{comment.text}</p>
      </div>
    </div>
  );
}
Comment.propTypes = {
  comment: PropTypes.object.isRequired,
  isReply: PropTypes.bool,
};

export default function CommentSection({ postId, initialComments = [], isLoggedIn, currentUser }) {
  const [comments, setComments] = useState(initialComments);
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(0);
  const [newComment, setNewComment] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleLike = async () => {
    if (!isLoggedIn) return;
    const next = !liked;
    setLiked(next);
    setLikeCount((c) => (next ? c + 1 : c - 1));

    if (next) {
      await supabase.from("likes").insert({ post_id: postId, user_id: currentUser.id });
    } else {
      await supabase.from("likes").delete().match({ post_id: postId, user_id: currentUser.id });
    }
  };

  const handleComment = async (e) => {
    e.preventDefault();
    if (!newComment.trim() || !isLoggedIn) return;
    setSubmitting(true);

    const authorName =
      currentUser.user_metadata?.full_name ??
      currentUser.email.split("@")[0];

    const { data, error } = await supabase
      .from("comments")
      .insert({
        post_id: postId,
        author_id: currentUser.id,
        author_name: authorName,
        text: newComment.trim(),
        parent_id: null,
      })
      .select()
      .single();

    if (!error && data) {
      setComments((prev) => [...prev, { ...data, replies: [] }]);
      setNewComment("");
    }
    setSubmitting(false);
  };

  return (
    <>
      {/* Like */}
      <div className="flex items-center justify-center py-8 border-t border-border-subtle mb-16">
        <button
          onClick={handleLike}
          disabled={!isLoggedIn}
          className="flex items-center space-x-2 px-6 py-3 rounded-full border border-border-subtle hover:border-primary/50 bg-surface-elevated hover:bg-surface-container transition-all duration-200 group active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          <span
            className={`material-symbols-outlined transition-colors ${
              liked ? "text-error" : "text-text-muted group-hover:text-error"
            }`}
            style={{ fontVariationSettings: liked ? "'FILL' 1" : "'FILL' 0" }}
          >
            favorite
          </span>
          <span className="font-label-caps text-label-caps text-on-surface group-hover:text-primary">
            {liked ? "Liked!" : "Like this post"}
          </span>
          <span className="font-label-caps text-label-caps text-text-muted pl-2 border-l border-border-subtle ml-2">
            {likeCount}
          </span>
        </button>
      </div>

      {/* Comments */}
      <section className="mb-24">
        <h2 className="font-headline-md text-headline-md text-on-surface mb-8">Discussions</h2>

        {!isLoggedIn ? (
          <div className="glass-panel p-6 rounded-lg flex flex-col md:flex-row items-center justify-between mb-8">
            <div className="mb-4 md:mb-0">
              <h3 className="font-body-md font-bold text-on-surface mb-1">Join the conversation</h3>
              <p className="font-body-md text-text-muted text-sm">
                Login to share your thoughts and interact with the community.
              </p>
            </div>
            <Link
              to="/login"
              className="font-label-caps text-label-caps px-6 py-3 bg-surface-container-high border border-border-subtle hover:border-primary text-on-surface rounded transition-all duration-150"
            >
              Login to Comment
            </Link>
          </div>
        ) : (
          <form onSubmit={handleComment} className="mb-8 flex flex-col gap-3">
            <textarea
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Share your thoughts..."
              rows={3}
              className="w-full bg-surface-elevated border border-border-subtle rounded-lg px-4 py-3 font-body-md text-body-md text-on-surface placeholder:text-text-muted focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-all resize-none"
            />
            <div className="flex justify-end">
              <button
                type="submit"
                disabled={submitting || !newComment.trim()}
                className="font-label-caps text-label-caps px-5 py-2.5 bg-primary-container text-on-primary-container rounded hover:bg-inverse-primary transition-colors disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98]"
              >
                {submitting ? "Posting..." : "Post Comment"}
              </button>
            </div>
          </form>
        )}

        <div className="space-y-6">
          {comments.map((comment) => (
            <div key={comment.id}>
              <Comment comment={comment} />
              {comment.replies?.map((reply) => (
                <Comment key={reply.id} comment={reply} isReply />
              ))}
            </div>
          ))}
          {comments.length === 0 && (
            <p className="font-body-md text-text-muted text-sm text-center py-8">
              No comments yet. Be the first to start the discussion.
            </p>
          )}
        </div>
      </section>
    </>
  );
}

CommentSection.propTypes = {
  postId: PropTypes.string.isRequired,
  initialComments: PropTypes.array,
  isLoggedIn: PropTypes.bool.isRequired,
  currentUser: PropTypes.object,
};
