import React, { useEffect, useState } from 'react';
import { CheckCircle, Copy, ExternalLink, X } from 'lucide-react';
import { useClipboard } from '../hooks/useClipboard';

interface ShortenedURL {
  id: string;
  original: string;
  shortened: string;
  timestamp: number;
}

interface SuccessAnimationProps {
  shortenedUrl: ShortenedURL;
  onClose: () => void;
}

const SuccessAnimation: React.FC<SuccessAnimationProps> = ({ shortenedUrl, onClose }) => {
  const [showConfetti, setShowConfetti] = useState(false);
  const { copyToClipboard, isCopied } = useClipboard();

  useEffect(() => {
    // Trigger confetti animation
    setShowConfetti(true);
  }, []);

  const handleCopy = () => {
    copyToClipboard(shortenedUrl.shortened);
  };

  const handleOpenUrl = () => {
    window.open(shortenedUrl.shortened, '_blank');
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      onClose();
    }
  };

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      onKeyDown={handleKeyPress}
      tabIndex={-1}
    >
      {/* Confetti */}
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="absolute w-3 h-3 animate-confetti"
              style={{
                left: `${Math.random() * 100}%`,
                backgroundColor: ['#3B82F6', '#8B5CF6', '#EC4899', '#10B981', '#F59E0B'][Math.floor(Math.random() * 5)],
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${3 + Math.random() * 2}s`,
              }}
            />
          ))}
        </div>
      )}

      {/* Success Modal */}
      <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl max-w-md w-full mx-4 p-8 animate-slide-up">
        <div className="flex justify-between items-start mb-6">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-green-100 dark:bg-green-900/50 rounded-full flex items-center justify-center animate-bounce">
              <CheckCircle className="w-7 h-7 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                Success!
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Your URL has been shortened
              </p>
            </div>
          </div>
          
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors duration-200"
          >
            <X className="w-5 h-5 text-gray-400" />
          </button>
        </div>

        {/* Original URL */}
        <div className="mb-4">
          <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1">
            Original URL
          </label>
          <div className="p-3 bg-gray-50 dark:bg-gray-900 rounded-lg">
            <p className="text-sm text-gray-700 dark:text-gray-300 truncate">
              {shortenedUrl.original}
            </p>
          </div>
        </div>

        {/* Shortened URL */}
        <div className="mb-6">
          <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1">
            Shortened URL
          </label>
          <div className="flex items-center space-x-2 p-3 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-lg border border-blue-200 dark:border-blue-700">
            <p className="text-blue-700 dark:text-blue-300 font-medium flex-1 truncate">
              {shortenedUrl.shortened}
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-3">
          <button
            onClick={handleCopy}
            className={`flex-1 flex items-center justify-center space-x-2 py-3 px-4 rounded-xl font-medium transition-all duration-200 ${
              isCopied
                ? 'bg-green-500 text-white'
                : 'bg-blue-500 hover:bg-blue-600 text-white shadow-lg hover:shadow-xl transform hover:scale-105'
            }`}
          >
            <Copy className="w-4 h-4" />
            <span>{isCopied ? 'Copied!' : 'Copy Link'}</span>
          </button>
          
          <button
            onClick={handleOpenUrl}
            className="flex items-center justify-center p-3 bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 rounded-xl transition-all duration-200 hover:scale-105"
            title="Open shortened URL"
          >
            <ExternalLink className="w-4 h-4" />
          </button>
        </div>

        {/* Celebration Message */}
        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600 dark:text-gray-300">
            🎉 Your link is ready to share! 🎉
          </p>
        </div>
      </div>
    </div>
  );
};

export default SuccessAnimation;