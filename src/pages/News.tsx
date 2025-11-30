import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import Footer from '../components/Footer';
import PostModal from '../components/PostModal';
import { ExternalLink, MessageCircle, Calendar, ImageIcon } from 'lucide-react';

interface InstagramPost {
  id: string;
  username: string;
  caption: string;
  media_url: string;
  media_type: string;
  permalink: string;
  timestamp: string;
  created_at: string;
  updated_at: string;
  carousel_images?: string[];
}

export default function News() {
  const [posts, setPosts] = useState<InstagramPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedPost, setSelectedPost] = useState<InstagramPost | null>(null);

  useEffect(() => {
    loadPosts();
    checkAndRefreshPosts();
  }, []);

  const loadPosts = async () => {
    setLoading(true);
    const { data } = await supabase
      .from('instagram_posts')
      .select('*')
      .order('timestamp', { ascending: false });
    if (data) {
      console.log('Loaded posts:', data.map(p => ({ id: p.id, carousel_count: p.carousel_images?.length || 0 })));
      setPosts(data);
    }
    setLoading(false);
  };

  const checkAndRefreshPosts = async () => {
    const { data } = await supabase
      .from('instagram_posts')
      .select('updated_at')
      .order('updated_at', { ascending: false })
      .limit(1)
      .maybeSingle();

    const lastUpdate = data?.updated_at ? new Date(data.updated_at) : null;
    const now = new Date();
    const dayInMs = 24 * 60 * 60 * 1000;

    if (!lastUpdate || (now.getTime() - lastUpdate.getTime()) > dayInMs) {
      await refreshPosts();
    }
  };

  const refreshPosts = async () => {
    try {
      const apiUrl = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/fetch-instagram-posts`;
      await fetch(apiUrl);
      await loadPosts();
    } catch (error) {
      console.error('Error refreshing posts:', error);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {selectedPost && (
        <PostModal post={selectedPost} onClose={() => setSelectedPost(null)} />
      )}

      <div className="bg-[#564090] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">News & Updates</h1>
          <p className="text-xl text-white/90">Latest from CUPE 5536 Instagram</p>
        </div>
      </div>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <a
              href="https://www.instagram.com/cupe5536/?hl=en"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[#564090] hover:text-[#4a3577] font-bold text-lg transition-colors"
            >
              Follow us @cupe5536 <ExternalLink className="h-5 w-5" />
            </a>
          </div>

          {loading ? (
            <div className="text-center py-12">
              <p className="text-gray-600">Loading posts...</p>
            </div>
          ) : posts.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {posts.map((post) => (
                <article
                  key={post.id}
                  className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 cursor-pointer"
                  onClick={() => setSelectedPost(post)}
                >
                  <div className="relative aspect-square bg-gray-100">
                    <img
                      src={post.media_url}
                      alt="Instagram post"
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = 'https://via.placeholder.com/400?text=Image+Unavailable';
                      }}
                    />
                    {post.carousel_images && post.carousel_images.length > 1 && (
                      <div className="absolute top-4 right-4 bg-black/70 text-white px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1">
                        <ImageIcon className="h-4 w-4" />
                        {post.carousel_images.length}
                      </div>
                    )}
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
                      <Calendar className="h-4 w-4" />
                      <time dateTime={post.timestamp}>
                        {new Date(post.timestamp).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </time>
                    </div>
                    <p className="text-gray-700 leading-relaxed mb-4 line-clamp-4">
                      {post.caption || 'View on Instagram'}
                    </p>
                    <div className="inline-flex items-center gap-2 text-[#564090] hover:text-[#4a3577] font-bold transition-colors">
                      View Full Post <ExternalLink className="h-4 w-4" />
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-white rounded-xl shadow-md">
              <MessageCircle className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 text-lg">
                No posts available yet. Posts are automatically updated daily.
              </p>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
