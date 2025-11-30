import { X, ExternalLink, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';

interface InstagramPost {
  id: string;
  username: string;
  caption: string;
  media_url: string;
  media_type: string;
  permalink: string;
  timestamp: string;
  carousel_images?: string[];
}

interface PostModalProps {
  post: InstagramPost;
  onClose: () => void;
}

export default function PostModal({ post, onClose }: PostModalProps) {
  const images = post.carousel_images && post.carousel_images.length > 0
    ? post.carousel_images
    : [post.media_url];
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  console.log('PostModal - Post:', post.id, 'Images:', images.length, 'Carousel:', post.carousel_images);

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  };

  const previousImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div
      className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl max-w-5xl w-full max-h-[90vh] overflow-hidden flex flex-col md:flex-row shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative md:w-3/5 bg-black flex items-center justify-center">
          <img
            src={images[currentImageIndex]}
            alt={`Post image ${currentImageIndex + 1}`}
            className="max-h-[50vh] md:max-h-[90vh] w-full object-contain"
            onError={(e) => {
              (e.target as HTMLImageElement).src = 'https://via.placeholder.com/600?text=Image+Unavailable';
            }}
          />

          {images.length > 1 && (
            <>
              <button
                onClick={previousImage}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-black rounded-full p-2 shadow-lg transition-all"
                aria-label="Previous image"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-black rounded-full p-2 shadow-lg transition-all"
                aria-label="Next image"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                {images.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`w-2 h-2 rounded-full transition-all ${
                      index === currentImageIndex
                        ? 'bg-white w-6'
                        : 'bg-white/50 hover:bg-white/75'
                    }`}
                    aria-label={`Go to image ${index + 1}`}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        <div className="md:w-2/5 flex flex-col max-h-[40vh] md:max-h-[90vh]">
          <div className="p-6 border-b border-gray-200 flex justify-between items-start">
            <div>
              <h3 className="font-bold text-xl text-gray-900">@{post.username}</h3>
              <time className="text-sm text-gray-500">
                {new Date(post.timestamp).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </time>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors"
              aria-label="Close modal"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6">
            <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
              {post.caption || 'No caption available'}
            </p>
          </div>

          <div className="p-6 border-t border-gray-200">
            <a
              href={post.permalink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#564090] text-white rounded-lg hover:bg-[#4a3577] transition-colors font-medium"
            >
              View on Instagram <ExternalLink className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
