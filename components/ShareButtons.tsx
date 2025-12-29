'use client';

import { Share2, Facebook, Twitter, Copy, Check } from 'lucide-react';
import { useState, useEffect } from 'react';

interface ShareButtonsProps {
  recipeName: string;
  recipeId: string;
}

export default function ShareButtons({ recipeName, recipeId }: ShareButtonsProps) {
  const [copied, setCopied] = useState(false);
  const [url, setUrl] = useState('');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setUrl(`${window.location.origin}/recipe/${recipeId}`);
    }
  }, [recipeId]);

  const handleShare = async () => {
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: recipeName,
          text: `Check out this Ethiopian recipe: ${recipeName}`,
          url: url,
        });
      } catch (err) {
        console.log('Error sharing:', err);
      }
    }
  };

  const handleCopy = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const shareToFacebook = () => {
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank');
  };

  const shareToTwitter = () => {
    window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(recipeName)}&url=${encodeURIComponent(url)}`, '_blank');
  };

  return (
    <div className="flex items-center gap-3 flex-wrap">
      <span className="text-sm font-medium text-gray-700">Share:</span>
      {typeof navigator !== 'undefined' && navigator.share && (
        <button
          onClick={handleShare}
          className="flex items-center gap-2 px-4 py-2 bg-accent-base text-white rounded-lg hover:bg-accent-dark transition-colors"
          aria-label="Share recipe"
        >
          <Share2 className="w-4 h-4" />
          <span className="text-sm">Share</span>
        </button>
      )}
      <button
        onClick={shareToFacebook}
        className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        aria-label="Share on Facebook"
      >
        <Facebook className="w-4 h-4" />
        <span className="text-sm">Facebook</span>
      </button>
      <button
        onClick={shareToTwitter}
        className="flex items-center gap-2 px-4 py-2 bg-sky-500 text-white rounded-lg hover:bg-sky-600 transition-colors"
        aria-label="Share on Twitter"
      >
        <Twitter className="w-4 h-4" />
        <span className="text-sm">Twitter</span>
      </button>
      <button
        onClick={handleCopy}
        className="flex items-center gap-2 px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
        aria-label="Copy link"
      >
        {copied ? (
          <>
            <Check className="w-4 h-4" />
            <span className="text-sm">Copied!</span>
          </>
        ) : (
          <>
            <Copy className="w-4 h-4" />
            <span className="text-sm">Copy Link</span>
          </>
        )}
      </button>
    </div>
  );
}

