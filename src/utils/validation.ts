export const validateUrl = (url: string): boolean => {
  try {
    // Add protocol if missing
    const urlWithProtocol = url.startsWith('http://') || url.startsWith('https://') 
      ? url 
      : `https://${url}`;
    
    // Use URL constructor to validate
    const urlObject = new URL(urlWithProtocol);
    
    // Additional validation rules
    const validProtocols = ['http:', 'https:'];
    const hasValidProtocol = validProtocols.includes(urlObject.protocol);
    const hasValidHost = urlObject.hostname.includes('.');
    const isNotLocalhost = !['localhost', '127.0.0.1', '::1'].includes(urlObject.hostname);
    
    return hasValidProtocol && hasValidHost && isNotLocalhost;
  } catch {
    return false;
  }
};

export const normalizeUrl = (url: string): string => {
  if (!url.startsWith('http://') && !url.startsWith('https://')) {
    return `https://${url}`;
  }
  return url;
};