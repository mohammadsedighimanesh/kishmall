export function getPageKey(pathname: string) {
  const segment = pathname.replace(/^\/fa\/?/, '').split('/')[0]
  return segment === 'publications' ? 'articles' : segment || 'home'
}
