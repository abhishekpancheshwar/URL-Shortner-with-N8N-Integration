import React from 'react';
import { History, Copy, ExternalLink, Trash2 } from 'lucide-react';
import { useClipboard } from '../hooks/useClipboard';

interface ShortenedURL {
  id: string;
  original: string;
  shortened: string;
  timestamp: number;
}

interface RecentURLsProps {
  urls: ShortenedURL[];
  onClear: () => void;
}

const RecentURLs: React.FC<RecentURLsProps> = ({ urls, onClear }) => {
  const { copyToClipboard, isCopied, copiedId, setCopiedId } = useClipboard();

  const handleCopy = (url: string, id: string) => {
    copyToClipboard(url);
    setCopiedId(id);
  };

  const formatTimeAgo = (timestamp: number) => {
    const now = Date.now();
    const diff = now - timestamp;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (days > 0) return `${days}d ago`;
    if (hours > 0) return `${hours}h ago`;
    if (minutes > 0) return `${minutes}m ago`;
    return 'Just now';
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-2">
          <History className="w-5 h-5 text-gray-600 dark:text-gray-400" />
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Recent URLs
          </h3>
        </div>
        
        <button
          onClick={onClear}
          className="flex items-center space-x-1 px-3 py-1 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors duration-200"
        >
          <Trash2 className="w-4 h-4" />
          <span>Clear</span>
        </button>
      </div>

      <div className="space-y-4">
        {urls.map((url, index) => (
          <div
            key={url.id}
            className="p-4 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-600 transition-all duration-200 animate-fade-in"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="flex items-start justify-between space-x-4">
              <div className="flex-1 min-w-0">
                <div className="mb-2">
                  <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Original URL
                  </p>
                  <p className="text-sm text-gray-700 dark:text-gray-300 truncate">
                    {url.original}
                  </p>
                </div>
                
                <div className="mb-2">
                  <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Shortened URL
                  </p>
                  <p className="text-sm text-blue-600 dark:text-blue-400 font-medium truncate">
                    {url.shortened}
                  </p>
                </div>
                
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {formatTimeAgo(url.timestamp)}
                </p>
              </div>

              <div className="flex items-center space-x-2">
                <button
                  onClick={() => handleCopy(url.shortened, url.id)}
                  className={`p-2 rounded-lg transition-all duration-200 ${
                    isCopied && copiedId === url.id
                      ? 'bg-green-100 dark:bg-green-900/50 text-green-600 dark:text-green-400'
                      : 'bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400 hover:bg-blue-200 dark:hover:bg-blue-800/50'
                  }`}
                  title="Copy to clipboard"
                >
                  <Copy className="w-4 h-4" />
                </button>
                
                <button
                  onClick={() => window.open(url.shortened, '_blank')}
                  className="p-2 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors duration-200"
                  title="Open URL"
                >
                  <ExternalLink className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentURLs;