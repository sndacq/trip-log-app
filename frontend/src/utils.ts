export function formatDuration(seconds: number = 0): string {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);

  const parts: string[] = [];

  if (hours > 0) {
    parts.push(`${hours} hr${hours > 1 ? 's' : ''}`);
  }

  if (minutes > 0) {
    parts.push(`${minutes} min`);
  }

  if (parts.length === 0) {
    return '0 min';
  }

  return parts.join(' ');
}