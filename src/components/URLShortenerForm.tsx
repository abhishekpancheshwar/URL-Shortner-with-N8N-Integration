import React, { useState, useRef, useEffect } from 'react';
import { Link, AlertCircle, Loader2 } from 'lucide-react';
import { validateUrl } from '../utils/validation';
import { shortenUrl } from '../utils/api';

interface URLShortenerFormProps {
  onUrlShortened: (originalUrl: string, shortenedUrl: string) => void;
}

const URLShortenerForm: React.FC<URLShortenerFormProps> = ({ onUrlShortened }) => {
  const [url, setUrl] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [isValidUrl, setIsValidUrl] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Auto-focus the input field when component mounts
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  useEffect(() => {
    // Validate URL on change
    if (url.trim()) {
      const isValid = validateUrl(url);
      setIsValidUrl(isValid);
      if (error && isValid) {
        setError('');
      }
    } else {
      setIsValidUrl(false);
    }
  }, [url, error]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!url.trim()) {
      setError('Please enter a URL');
      return;
    }

    if (!isValidUrl) {
      setError('Please enter a valid URL (include http:// or https://)');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      const shortenedUrl = await shortenUrl(url);
      onUrlShortened(url, shortenedUrl);
      setUrl('');
      setIsValidUrl(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to shorten URL. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      setUrl('');
      setError('');
      setIsValidUrl(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="relative">
          <div className="relative flex items-center">
            <div className="absolute left-4 z-10">
              <Link className="w-5 h-5 text-gray-400" />
            </div>
            
            <input
              ref={inputRef}
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="Enter your long URL here..."
              className={`w-full pl-12 pr-4 py-4 text-lg bg-white dark:bg-gray-800 border-2 rounded-2xl shadow-lg focus:outline-none focus:ring-4 transition-all duration-300 ${
                error
                  ? 'border-red-500 focus:border-red-500 focus:ring-red-100 dark:focus:ring-red-900/50'
                  : isValidUrl
                  ? 'border-green-500 focus:border-green-500 focus:ring-green-100 dark:focus:ring-green-900/50'
                  : 'border-gray-200 dark:border-gray-700 focus:border-blue-500 focus:ring-blue-100 dark:focus:ring-blue-900/50'
              } text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400`}
              disabled={isLoading}
              autoComplete="url"
            />

            {isValidUrl && (
              <div className="absolute right-4 z-10">
                <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center animate-scale-in">
                  <div className="w-3 h-3 bg-white rounded-full"></div>
                </div>
              </div>
            )}
          </div>

          {error && (
            <div className="flex items-center space-x-2 mt-2 text-red-600 dark:text-red-400 animate-shake">
              <AlertCircle className="w-4 h-4" />
              <p className="text-sm">{error}</p>
            </div>
          )}
        </div>

        <button
          type="submit"
          disabled={!isValidUrl || isLoading}
          className={`w-full py-4 text-lg font-semibold rounded-2xl transition-all duration-300 transform ${
            !isValidUrl || isLoading
              ? 'bg-gray-300 dark:bg-gray-700 text-gray-500 dark:text-gray-400 cursor-not-allowed'
              : 'bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white shadow-lg hover:shadow-xl hover:scale-105 active:scale-95'
          } focus:outline-none focus:ring-4 focus:ring-blue-100 dark:focus:ring-blue-900/50`}
        >
          {isLoading ? (
            <div className="flex items-center justify-center space-x-2">
              <Loader2 className="w-5 h-5 animate-spin" />
              <span>Shortening your URL...</span>
            </div>
          ) : (
            'Shorten URL'
          )}
        </button>
      </form>

      {isLoading && (
        <div className="mt-8 text-center">
          <div className="inline-flex items-center space-x-2 text-blue-600 dark:text-blue-400">
            <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse"></div>
            <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
            <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
          </div>
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
            Creating your shortened URL...
          </p>
        </div>
      )}
    </div>
  );
};

export default URLShortenerForm;