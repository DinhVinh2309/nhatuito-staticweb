import { Link } from 'react-router-dom';
import { LuArrowRight, LuCalendar, LuClock } from 'react-icons/lu';
import { Reveal } from './UiHelpers';

export default function PostCard({ post, delay = 0 }) {
  return (
    <Reveal delay={delay}>
      <article className="post-card" style={{ height: '100%' }}>
        <Link to={`/bai-viet/${post.slug}`} className="post-card-thumb" aria-label={post.title}>
          <img src={post.cover} alt={post.title} loading="lazy" />
          <span className={`pill pill-${post.categoryTheme || 'peach'} post-card-pill`}>
            {post.category}
          </span>
        </Link>

        <div className="post-card-body">
          <div className="post-meta">
            <span className="inline-icon">
              <LuCalendar size={14} /> {post.dateDisplay}
            </span>
            <span className="inline-icon">
              <LuClock size={14} /> {post.readTime}
            </span>
          </div>
          <h3 className="post-card-title">
            <Link to={`/bai-viet/${post.slug}`}>{post.title}</Link>
          </h3>
          <p className="post-card-excerpt">{post.excerpt}</p>
          <Link to={`/bai-viet/${post.slug}`} className="post-card-link">
            Đọc tiếp câu chuyện <LuArrowRight size={15} />
          </Link>
        </div>
      </article>
    </Reveal>
  );
}
