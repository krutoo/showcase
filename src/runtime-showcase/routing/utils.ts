// @todo экспортировать из пакета?
export function addBasePath(base: string, path: string): string {
  // и base и path могут начинаться и заканчиваться на "/" а могут и нет
  // чтобы правильно реализовать склеивание используем URL
  // URL поддерживается в Node.js и в браузерах очень давно
  const url = new URL(path, new URL(base, 'http://stub.com'));

  return `${url.pathname}${url.hash}${url.search}`;
}

export function removeBasePath(base: string, path: string): string {
  const url = new URL(path, new URL(base, 'http://stub.com'));

  return `${url.pathname.replace(base, '')}${url.hash}${url.search}`;
}

export function formatStoryPathname(path: string): string {
  return `/${path.replace(/^\//, '').replace(/\/$/, '')}`;
}
