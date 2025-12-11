import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { postsApi } from '../api/posts';
import { formatDate } from '../utils/formatDate';
import '../styles/Posts.css';

const CATEGORIES = ['General', 'Technology', 'Gaming', 'News', 'Discussion'];

export const Posts = () => {
  const [selectedCategory, setSelectedCategory] = useState<string | undefined>(undefined);

  const { data: posts = [], isLoading } = useQuery({
    queryKey: ['posts', selectedCategory],
    queryFn: () => postsApi.getPosts(selectedCategory),
  });

  return (
    <div className="posts-page">
      <header className="posts-header">
        <h1>Community Posts</h1>
        <p>Browse and discuss topics with the community</p>
      </header>

      <div className="category-filter">
        <button
          onClick={() => setSelectedCategory(undefined)}
          className={`category-btn ${selectedCategory === undefined ? 'active' : ''}`}
        >
          All
        </button>
        {CATEGORIES.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
          >
            {category}
          </button>
        ))}
      </div>

      {isLoading ? (
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Loading posts...</p>
        </div>
      ) : posts.length > 0 ? (
        <div className="posts-list">
          {posts.map((post) => (
            <article key={post.id} className="post-card">
              <div className="post-card-header">
                <span className="post-category">{post.category}</span>
                <span className="post-date">{formatDate(post.createdAt)}</span>
              </div>
              <Link to={`/posts/${post.id}`} className="post-title">
                <h2>{post.title}</h2>
              </Link>
              <p className="post-excerpt">
                {post.content.length > 200
                  ? `${post.content.substring(0, 200)}...`
                  : post.content}
              </p>
              <div className="post-card-footer">
                <span className="post-author">
                  by {post.author.username}
                  {post.author.role === 'admin' && <span className="badge">Admin</span>}
                </span>
                <div className="post-stats">
                  <span>❤️ {post.likeCount}</span>
                  <span>💬 {post.commentCount}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="no-posts">
          <p>No posts found in this category.</p>
        </div>
      )}
    </div>
  );
};
