import { useState, useEffect } from 'react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { Heart, MessageCircle, Send, User as UserIcon } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
    const [posts, setPosts] = useState([]);
    const [newPost, setNewPost] = useState('');
    const { user, logout } = useAuth();

    const fetchPosts = async () => {
        const res = await api.get('/posts');
        setPosts(res.data);
    };

    useEffect(() => {
        fetchPosts();
    }, []);

    const handleCreatePost = async (e) => {
        e.preventDefault();
        if (!newPost.trim()) return;
        await api.post('/posts', { content: newPost });
        setNewPost('');
        fetchPosts();
    };

    const handleLike = async (postId) => {
        await api.post(`/likes/${postId}`);
        fetchPosts();
    };

    return (
        <div>
            <nav className="nav">
                <div className="nav-content">
                    <h1 style={{ margin: 0, fontSize: '1.2rem' }}>SocialMedia</h1>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                        <Link to="/profile" style={{ display: 'flex', alignItems: 'center', gap: '4px', textDecoration: 'none', color: 'var(--text-main)' }}>
                            <UserIcon size={18} />
                            <span>{user?.username}</span>
                        </Link>
                        <button onClick={logout} className="btn btn-secondary">Déconnexion</button>
                    </div>
                </div>
            </nav>

            <div className="container">
                <div className="card">
                    <form onSubmit={handleCreatePost}>
                        <textarea
                            placeholder="Quoi de neuf ?"
                            value={newPost}
                            onChange={(e) => setNewPost(e.target.value)}
                            style={{ height: '100px', resize: 'none' }}
                        />
                        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '10px' }}>
                            <button className="btn">Publier</button>
                        </div>
                    </form>
                </div>

                {posts.map((post) => (
                    <PostCard key={post.id} post={post} onLike={() => handleLike(post.id)} />
                ))}
            </div>
        </div>
    );
}

function PostCard({ post, onLike }) {
    const [comments, setComments] = useState([]);
    const [showComments, setShowComments] = useState(false);
    const [newComment, setNewComment] = useState('');

    const fetchComments = async () => {
        const res = await api.get(`/comments/${post.id}`);
        setComments(res.data);
    };

    const handleAddComment = async (e) => {
        e.preventDefault();
        if (!newComment.trim()) return;
        await api.post(`/comments/${post.id}`, { content: newComment });
        setNewComment('');
        fetchComments();
    };

    return (
        <div className="card">
            <div className="post-header">
                <span className="author-name">{post.authorName}</span>
                <span className="post-date">{new Date(post.createdAt).toLocaleString()}</span>
            </div>
            <div className="post-content">{post.content}</div>
            <div className="post-actions">
                <button className={`action-btn ${post.likedByCurrentUser ? 'active' : ''}`} onClick={onLike}>
                    <Heart size={18} fill={post.likedByCurrentUser ? 'currentColor' : 'none'} />
                    {post.likeCount}
                </button>
                <button className="action-btn" onClick={() => {
                    if (!showComments) fetchComments();
                    setShowComments(!showComments);
                }}>
                    <MessageCircle size={18} />
                    Commenter
                </button>
            </div>

            {showComments && (
                <div className="comment-section">
                    {comments.map((comment) => (
                        <div key={comment.id} className="comment">
                            <span className="comment-author">{comment.authorName}</span>
                            <span className="comment-content">{comment.content}</span>
                        </div>
                    ))}
                    <form onSubmit={handleAddComment} style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
                        <input
                            placeholder="Écrire un commentaire..."
                            value={newComment}
                            onChange={(e) => setNewComment(e.target.value)}
                        />
                        <button className="btn" style={{ padding: '8px' }}><Send size={16} /></button>
                    </form>
                </div>
            )}
        </div>
    );
}
