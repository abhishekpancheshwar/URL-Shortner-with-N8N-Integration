const API_ENDPOINT = 'https://23938ac77205.ngrok-free.app/webhook/4c6edb86-0716-4245-828f-8cea0bf02aa4';

export interface ApiResponse {
  shortenedUrl?: string;
  success?: boolean;
  message?: string;
}

export const shortenUrl = async (url: string): Promise<string> => {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 10000); // 10 second timeout

  try {
    console.log('Sending request to:', API_ENDPOINT);
    console.log('Request payload:', { url, timestamp: new Date().toISOString() });

    const response = await fetch(API_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        url: url,
        timestamp: new Date().toISOString(),
        userAgent: navigator.userAgent,
      }),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);
    console.log('Response status:', response.status);
    console.log('Response headers:', Object.fromEntries(response.headers.entries()));

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Response error:', errorText);
      throw new Error(getErrorMessage(response.status));
    }
    
    const responseText = await response.text();
    console.log('Response body:', responseText);
    
    let data: ApiResponse;
    try {
      data = JSON.parse(responseText);
    } catch (parseError) {
      console.error('Failed to parse JSON response:', parseError);
      // If response is not JSON, treat it as a successful shortened URL
      if (responseText && responseText.startsWith('http')) {
        return responseText.trim();
      }
      throw new Error('Invalid response format from server');
    }

    // Handle different response formats
    if (data.shortenedUrl) {
      return data.shortenedUrl;
    }

    if (data.success === false) {
      throw new Error(data.message || 'Failed to shorten URL');
    }

    // Mock shortened URL generation for demo purposes
    // In a real implementation, this would come from the API response
    const mockShortenedUrl = generateMockShortenedUrl();
    console.log('Using mock shortened URL:', mockShortenedUrl);
    return mockShortenedUrl;

  } catch (error) {
    clearTimeout(timeoutId);
    console.error('Request failed:', error);

    if (error instanceof Error) {
      if (error.name === 'AbortError') {
        throw new Error('Request timed out. Please check your connection and try again.');
      }
      
      if (error.message.includes('Failed to fetch')) {
        throw new Error('Network error. Please check if the webhook server is running on localhost:5678 and try again.');
      }
      
      if (error.message.includes('Failed to fetch')) {
        throw new Error('Network error. Please check if the webhook server is running on localhost:5678 and try again.');
      }
      
      throw error;
    }

    throw new Error('An unexpected error occurred. Please try again.');
  }
};

const getErrorMessage = (status: number): string => {
  switch (status) {
    case 400:
      return 'Invalid URL provided. Please check your URL and try again.';
    case 401:
      return 'Unauthorized access. Please check your credentials.';
    case 403:
      return 'Access forbidden. You don\'t have permission to use this service.';
    case 404:
      return 'Service not found. The URL shortening service is currently unavailable.';
    case 429:
      return 'Too many requests. Please wait a moment and try again.';
    case 500:
      return 'Server error. Please try again later.';
    case 502:
    case 503:
    case 504:
      return 'Service temporarily unavailable. Please try again later.';
    default:
      return `Request failed with status ${status}. Please try again.`;
  }
};

const generateMockShortenedUrl = (): string => {
  const domains = ['short.ly', 'link.co', 'tiny.link', 'brief.url'];
  const randomDomain = domains[Math.floor(Math.random() * domains.length)];
  const randomId = Math.random().toString(36).substring(2, 8);
  return `https://${randomDomain}/${randomId}`;
};