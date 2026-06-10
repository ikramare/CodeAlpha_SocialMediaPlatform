import { useState, useEffect } from 'react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { Heart, MessageCircle, User as UserIcon, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Profile() {
    const [posts, setPosts] = useState([]);
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const fetchMyPosts = async () => {
        try {
            const res = await api.get('/posts/me');
            setPosts(res.data);
        } catch (err) {
            console.error("Erreur lors de la récupération de mes posts", err);
        }
    };

    useEffect(() => {
        fetchMyPosts();
    }, []);

    return (
        <div>
            <nav className="nav">
                <div className="nav-content">
                    <button onClick={() => navigate('/')} className="action-btn" style={{ color: 'var(--text-main)' }}>
                        <ArrowLeft size={20} />
                    </button>
                    <h1 style={{ margin: 0, fontSize: '1.2rem' }}>Mon Espace</h1>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                        <button onClick={logout} className="btn btn-secondary">Déconnexion</button>
                    </div>
                </div>
            </nav>

            <div className="container">
                <div className="card" style={{ textAlign: 'center', padding: '40px 20px' }}>
                    <div style={{ 
                        width: '80px', 
                        height: '80px', 
                        backgroundColor: 'var(--primary)', 
                        borderRadius: '50%', 
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'center', 
                        margin: '0 auto 16px',
                        color: 'white'
                    }}>
                        <UserIcon size={40} />
                    </div>
                    <h2 style={{ margin: '0 0 8px' }}>{user?.username}</h2>
                    <p style={{ color: 'var(--text-muted)', margin: 0 }}>Membre de SocialMedia</p>
                    <div style={{ display: 'flex', justifyContent: 'center', gap: '24px', marginTop: '24px' }}>
                        <div>
                            <div style={{ fontWeight: 'bold', fontSize: '1.2rem' }}>{posts.length}</div>
                            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Publications</div>
                        </div>
                    </div>
                </div>

                <h3 style={{ marginBottom: '16px' }}>Mes publications</h3>
                {posts.length === 0 ? (
                    <p style={{ textAlign: 'center', color: 'var(--text-muted)' }}>Vous n'avez pas encore publié de posts.</p>
                ) : (
                    posts.map((post) => (
                        <PostCard key={post.id} post={post} />
                    ))
                )}
            </div>
        </div>
    );
}

// Composant simplifié pour le profil (sans interaction complexe pour l'instant)
function PostCard({ post }) {
    return (
        <div className="card">
            <div className="post-header">
                <span className="author-name">{post.authorName}</span>
                <span className="post-date">{new Date(post.createdAt).toLocaleString()}</span>
            </div>
            <div className="post-content">{post.content}</div>
            <div className="post-actions">
                <div className="action-btn">
                    <Heart size={18} />
                    {post.likeCount}
                </div>
                <div className="action-btn">
                    <MessageCircle size={18} />
                    Commentaires
                </div>
            </div>
        </div>
    );
}
