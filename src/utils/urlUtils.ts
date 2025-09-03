export const extractDomain = (url: string): string => {
  try {
    const urlObj = new URL(url);
    return urlObj.hostname;
  } catch (error) {
    // If URL parsing fails, try to extract domain manually
    const match = url.match(/^https?:\/\/([^\/]+)/);
    return match ? match[1] : url;
  }
};

export const getFaviconUrl = (url: string): string => {
  const domain = extractDomain(url);
  return `https://www.google.com/s2/favicons?domain=${domain}&sz=32`;
};

export const isSecureUrl = (url: string): boolean => {
  return url.startsWith('https://');
};

export const getUrlDisplayName = (url: string): string => {
  const domain = extractDomain(url);
  
  // Remove common prefixes
  const cleanDomain = domain
    .replace(/^www\./, '')
    .replace(/^m\./, '')
    .replace(/^mobile\./, '');
  
  return cleanDomain;
};

export const categorizeUrl = (url: string): string => {
  const domain = extractDomain(url).toLowerCase();
  
  if (domain.includes('github.com') || domain.includes('gitlab.com') || domain.includes('bitbucket.org')) {
    return 'Development';
  } else if (domain.includes('stackoverflow.com') || domain.includes('stackexchange.com') || domain.includes('reddit.com')) {
    return 'Community';
  } else if (domain.includes('youtube.com') || domain.includes('netflix.com') || domain.includes('twitch.tv')) {
    return 'Entertainment';
  } else if (domain.includes('gmail.com') || domain.includes('outlook.com') || domain.includes('mail.')) {
    return 'Email';
  } else if (domain.includes('chatgpt.com') || domain.includes('claude.ai') || domain.includes('bard.google.com')) {
    return 'AI Assistant';
  } else if (domain.includes('google.com') || domain.includes('bing.com') || domain.includes('duckduckgo.com')) {
    return 'Search';
  } else if (domain.includes('localhost') || domain.includes('127.0.0.1') || domain.includes('192.168.')) {
    return 'Local Development';
  } else {
    return 'Other';
  }
};
