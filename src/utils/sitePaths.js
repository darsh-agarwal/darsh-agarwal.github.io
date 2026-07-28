const trimTrailingSlash = (value) => value.replace(/\/+$/, '');

export const getPublicBasePath = () => {
  const raw = process.env.PUBLIC_URL || '';
  if (!raw || raw === '.') return '';
  return trimTrailingSlash(raw);
};

export const withBasePath = (path) => {
  if (!path) return getPublicBasePath() || '/';
  if (/^https?:\/\//i.test(path) || path.startsWith('data:')) return path;
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const base = getPublicBasePath();
  return `${base}${normalizedPath}`;
};

export const buildHashRouteUrl = (route) => {
  if (typeof window === 'undefined') return '';
  const cleanRoute = route.startsWith('/') ? route : `/${route}`;
  return `${window.location.origin}${getPublicBasePath()}/#${cleanRoute}`;
};
