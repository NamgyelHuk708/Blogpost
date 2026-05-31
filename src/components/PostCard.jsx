import PropTypes from "prop-types";
import { Link } from "react-router-dom";

const postShape = PropTypes.shape({
  id: PropTypes.string.isRequired,
  title: PropTypes.string,
  excerpt: PropTypes.string,
  tag: PropTypes.string,
  tagColor: PropTypes.string,
  cover_image: PropTypes.string,
  date: PropTypes.string,
  dateISO: PropTypes.string,
  likes: PropTypes.number,
  comments: PropTypes.number,
});

const tagStyles = {
  primary: {
    wrapper: "text-primary bg-primary/10",
    hover: "hover:shadow-[0_0_30px_rgba(124,58,237,0.15)] hover:border-primary-container/40",
  },
  tertiary: {
    wrapper: "text-tertiary-fixed-dim bg-tertiary-container/20 border border-tertiary-container/30",
    hover: "hover:shadow-[0_0_20px_rgba(124,58,237,0.1)] hover:border-primary-container/30",
  },
  secondary: {
    wrapper: "text-secondary-fixed-dim bg-secondary-container/10 border border-secondary-container/20",
    hover: "hover:shadow-[0_0_20px_rgba(124,58,237,0.1)] hover:border-primary-container/30",
  },
  error: {
    wrapper: "text-error bg-error-container/20 border border-error-container/30",
    hover: "hover:shadow-[0_0_20px_rgba(124,58,237,0.1)] hover:border-primary-container/30",
  },
};

export function FeaturedCard({ post }) {
  const styles = tagStyles[post.tagColor] ?? tagStyles.primary;

  return (
    <Link
      to={`/post/${post.id}`}
      className={`col-span-1 md:col-span-2 lg:col-span-2 bg-surface-elevated border border-border-subtle rounded-xl flex flex-col justify-between gap-0 group ${styles.hover} transition-all duration-300 ease-out relative overflow-hidden`}
    >
      {post.cover_image && (
        <img src={post.cover_image} alt={post.title} className="w-full h-52 object-cover" />
      )}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-container/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
      <div className="flex flex-col gap-4 relative z-10 p-6 lg:p-8">
        <span className={`font-label-caps text-label-caps px-2 py-1 rounded w-fit ${styles.wrapper}`}>
          {post.tag}
        </span>
        <h2 className="font-display-lg text-display-lg-mobile md:text-display-lg text-on-surface group-hover:text-primary transition-colors duration-200">
          {post.title}
        </h2>
        <p className="font-body-md text-body-md text-text-muted max-w-2xl">{post.excerpt}</p>
      </div>
      <div className="flex items-center gap-6 font-code-sm text-code-sm text-text-muted relative z-10 px-6 lg:px-8 pb-6">
        <time dateTime={post.dateISO}>{post.date}</time>
        <div className="flex gap-4">
          <span className="flex items-center gap-1 hover:text-primary transition-colors">
            <span className="material-symbols-outlined text-[18px]">favorite</span> {post.likes}
          </span>
          <span className="flex items-center gap-1 hover:text-primary transition-colors">
            <span className="material-symbols-outlined text-[18px]">chat_bubble</span> {post.comments}
          </span>
        </div>
      </div>
    </Link>
  );
}
FeaturedCard.propTypes = { post: postShape.isRequired };

export function PostCard({ post }) {
  const styles = tagStyles[post.tagColor] ?? tagStyles.primary;

  return (
    <Link
      to={`/post/${post.id}`}
      className={`bg-surface-elevated border border-border-subtle rounded-xl flex flex-col justify-between gap-0 group ${styles.hover} transition-all duration-300 ease-out overflow-hidden`}
    >
      {post.cover_image && (
        <img src={post.cover_image} alt={post.title} className="w-full h-40 object-cover" />
      )}
      <div className="flex flex-col gap-3 p-6 flex-1">
        <span className={`font-label-caps text-label-caps px-2 py-1 rounded w-fit ${styles.wrapper}`}>
          {post.tag}
        </span>
        <h3 className="font-headline-md text-headline-md text-on-surface group-hover:text-primary transition-colors duration-200 leading-tight">
          {post.title}
        </h3>
        <p className="font-body-md text-body-md text-text-muted line-clamp-2">{post.excerpt}</p>
      </div>
      <div className="flex justify-between items-center font-code-sm text-code-sm text-text-muted border-t border-border-subtle px-6 py-4">
        <time dateTime={post.dateISO}>{post.date}</time>
        <div className="flex gap-3">
          <span className="flex items-center gap-1">
            <span className="material-symbols-outlined text-[16px]">favorite</span> {post.likes}
          </span>
          <span className="flex items-center gap-1">
            <span className="material-symbols-outlined text-[16px]">chat_bubble</span> {post.comments}
          </span>
        </div>
      </div>
    </Link>
  );
}
PostCard.propTypes = { post: postShape.isRequired };
