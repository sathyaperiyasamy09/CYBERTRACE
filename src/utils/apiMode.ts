export type DataMode = 'production' | 'test';

let currentMode: DataMode = 'production';

export function getApiDataMode(): DataMode {
  return currentMode;
}

export function setApiDataMode(mode: DataMode): void {
  currentMode = mode === 'test' ? 'test' : 'production';
}

export function withDataMode(path: string, mode: DataMode = currentMode): string {
  const sep = path.includes('?') ? '&' : '?';
  return `${path}${sep}mode=${encodeURIComponent(mode)}`;
}
