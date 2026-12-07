export type Theme = 'light' | 'dark';

interface ThemeToggleProps {
  theme: Theme;
  onToggle: () => void;
}

export function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
  const next = theme === 'light' ? 'dark' : 'light';
  return (
    <button type="button" className="button" onClick={onToggle} aria-label={`Switch to ${next} theme`}>
      {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
    </button>
  );
}
