const WEB_ROUTE = /^\/?(?:[a-z]{2}\/)?(masters|jobs)(?:\/([\w-]+))?\/?$/;

export function redirectSystemPath({ path }: { path: string; initial: boolean }) {
  try {
    const url = new URL(path, 'https://e-usta.uz');
    const match = WEB_ROUTE.exec(url.pathname);
    if (!match) return path;
    const [, section, id] = match;
    return id ? `/${section}/${id}` : `/${section}`;
  } catch {
    return '/';
  }
}
