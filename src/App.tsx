import React, { useState, useEffect } from 'react';
import { Moon, Sun, Link, Copy, ExternalLink, History, Zap, CheckCircle } from 'lucide-react';
import URLShortenerForm from './components/URLShortenerForm';
import RecentURLs from './components/RecentURLs';
import SuccessAnimation from './components/SuccessAnimation';
import { useLocalStorage } from './hooks/useLocalStorage';

interface ShortenedURL {
  id: string;
  original: string;
  shortened: string;
  timestamp: number;
}

function App() {
  const [darkMode, setDarkMode] = useLocalStorage('darkMode', false);
  const [recentUrls, setRecentUrls] = useLocalStorage<ShortenedURL[]>('recentUrls', []);
  const [showSuccess, setShowSuccess] = useState(false);
  const [lastShortenedUrl, setLastShortenedUrl] = useState<ShortenedURL | null>(null);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const handleUrlShortened = (originalUrl: string, shortenedUrl: string) => {
    const newUrl: ShortenedURL = {
      id: Math.random().toString(36).substr(2, 9),
      original: originalUrl,
      shortened: shortenedUrl,
      timestamp: Date.now(),
    };

    setLastShortenedUrl(newUrl);
    setRecentUrls(prev => [newUrl, ...prev.slice(0, 9)]);
    setShowSuccess(true);
  };

  const handleCloseSuccess = () => {
    setShowSuccess(false);
    setLastShortenedUrl(null);
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-blue-900 dark:to-purple-900 transition-all duration-500">
      {/* Header */}
      <header className="relative z-10 px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <div className="p-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg shadow-lg">
              <Link className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              LinkShrink
            </h1>
          </div>
          
          <button
            onClick={toggleDarkMode}
            className="p-2 rounded-lg bg-white dark:bg-gray-800 shadow-md hover:shadow-lg transition-all duration-200 hover:scale-105"
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {darkMode ? (
              <Sun className="w-5 h-5 text-yellow-500" />
            ) : (
              <Moon className="w-5 h-5 text-gray-600" />
            )}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="px-6 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-100 to-purple-100 dark:from-blue-900/50 dark:to-purple-900/50 px-4 py-2 rounded-full mb-6">
              <Zap className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              <span className="text-sm font-medium text-blue-800 dark:text-blue-300">
                Lightning Fast URL Shortening
              </span>
            </div>
            
            <h2 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
              Shorten URLs
              <br />
              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                Effortlessly
              </span>
            </h2>
            
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed">
              Transform your long, complex URLs into clean, shareable links with our premium URL shortening service.
            </p>
          </div>

          {/* URL Shortener Form */}
          <div className="mb-16">
            <URLShortenerForm onUrlShortened={handleUrlShortened} />
          </div>

          {/* Recent URLs */}
          {recentUrls.length > 0 && (
            <div className="mb-16">
              <RecentURLs urls={recentUrls} onClear={() => setRecentUrls([])} />
            </div>
          )}

          {/* Features */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="text-center p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                Lightning Fast
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Shorten your URLs in milliseconds with our optimized infrastructure.
              </p>
            </div>

            <div className="text-center p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-purple-600 rounded-lg flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                Reliable
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                99.9% uptime guarantee with robust error handling and monitoring.
              </p>
            </div>

            <div className="text-center p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-pink-600 rounded-lg flex items-center justify-center mx-auto mb-4">
                <History className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                History Tracking
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Keep track of all your shortened URLs with our built-in history feature.
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="px-6 py-12 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="p-1 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg">
              <Link className="w-5 h-5 text-white" />
            </div>
            <span className="text-lg font-semibold text-gray-900 dark:text-white">
              LinkShrink
            </span>
          </div>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            Professional URL shortening service with premium features and reliability.
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Made with ❤️ using modern web technologies
          </p>
        </div>
      </footer>

      {/* Success Animation */}
      {showSuccess && lastShortenedUrl && (
        <SuccessAnimation
          shortenedUrl={lastShortenedUrl}
          onClose={handleCloseSuccess}
        />
      )}
    </div>
  );
}

export default App;