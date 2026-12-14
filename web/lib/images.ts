export function unsplash(id: string, width = 1600) {
  return `https://images.unsplash.com/photo-${id}?q=80&w=${width}&auto=format&fit=crop`;
}

export function simpleIcon(slug: string) {
  return `https://cdn.simpleicons.org/${slug}/ffffff`;
}
