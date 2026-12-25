export const config = {
  matcher: ['/', '/operateurs/', '/comparatif/']
};

export default function middleware(request) {
  const url = new URL(request.url);
  const target = new URL('/api/render', url.origin);
  target.search = url.search;
  target.searchParams.set('page', url.pathname);
  return new Response(null, {
    headers: {
      'x-middleware-rewrite': target.toString()
    }
  });
}
