'use client';

import { useState } from 'react';
import { MessageCircle, Send, User } from 'lucide-react';

interface Comment {
  id: string;
  author: string;
  text: string;
  date: string;
  rating?: number;
}

export default function RecipeComments({ recipeId }: { recipeId: string }) {
  const [comments, setComments] = useState<Comment[]>([
    {
      id: '1',
      author: 'Sarah M.',
      text: 'This recipe is amazing! I made it for dinner last night and my family loved it. The flavors are so authentic!',
      date: '2 days ago',
      rating: 5,
    },
    {
      id: '2',
      author: 'John D.',
      text: 'Great recipe! I added a bit more spice to mine, but overall it turned out perfectly.',
      date: '5 days ago',
      rating: 4,
    },
  ]);
  const [newComment, setNewComment] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newComment.trim()) {
      const comment: Comment = {
        id: Date.now().toString(),
        author: 'You',
        text: newComment,
        date: 'Just now',
        rating: 5,
      };
      setComments([comment, ...comments]);
      setNewComment('');
    }
  };

  return (
    <div className="mt-12">
      <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
        <MessageCircle className="w-6 h-6 text-primary-500" />
        Comments ({comments.length})
      </h3>
      
      <form onSubmit={handleSubmit} className="mb-8">
        <div className="flex gap-3">
          <textarea
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="Share your cooking experience..."
            className="flex-1 px-4 py-3 border-2 border-neutral-gill rounded-lg focus:border-primary-500 focus:outline-none resize-none"
            rows={3}
          />
          <button
            type="submit"
            className="px-6 py-3 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors flex items-center gap-2 h-fit"
          >
            <Send className="w-5 h-5" />
            <span>Post</span>
          </button>
        </div>
      </form>

      <div className="space-y-6">
        {comments.map((comment) => (
          <div key={comment.id} className="bg-neutral-gill/30 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-primary-500 rounded-full flex items-center justify-center flex-shrink-0">
                <User className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <span className="font-semibold text-gray-900">{comment.author}</span>
                  {comment.rating && (
                    <span className="text-sm text-accent-base font-medium">
                      ⭐ {comment.rating}/5
                    </span>
                  )}
                  <span className="text-sm text-gray-500">{comment.date}</span>
                </div>
                <p className="text-gray-700">{comment.text}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}


