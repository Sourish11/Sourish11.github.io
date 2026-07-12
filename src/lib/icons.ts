// Eagerly import every SVG in components/Icons as a URL string.
const modules = import.meta.glob('../components/Icons/*.svg', {
  query: '?url',
  import: 'default',
  eager: true,
}) as Record<string, string>;

const byBasename: Record<string, string> = {};
for (const [path, url] of Object.entries(modules)) {
  const base = path.split('/').pop()!.replace(/\.svg$/, '');
  byBasename[base] = url;
}

export function resolveIcon(basename?: string): string | undefined {
  if (!basename) return undefined;
  return byBasename[basename];
}
