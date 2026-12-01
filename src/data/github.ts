export interface GitHubRepo {
  name: string;
  description: string;
  language: string;
  stars: number;
  href: string;
}

export const githubRepos: GitHubRepo[] = [
  {
    name: 'tiny-diff',
    description: 'Zero-dependency structural diff library for TypeScript objects and arrays.',
    language: 'TypeScript',
    stars: 42,
    href: 'https://github.com/alexrivera/tiny-diff',
  },
  {
    name: 'bench-cli',
    description: 'Minimal command-line benchmarking runner with warmups and markdown tables.',
    language: 'Rust',
    stars: 28,
    href: 'https://github.com/alexrivera/bench-cli',
  },
  {
    name: 'focus-trap-lite',
    description: 'Accessible 1.2 KB focus trap hook for modals and drawers in React 19.',
    language: 'TypeScript',
    stars: 19,
    href: 'https://github.com/alexrivera/focus-trap-lite',
  },
  {
    name: 'dotfiles',
    description: 'Reproducible macOS and Linux shell, Neovim, and terminal setup.',
    language: 'Shell',
    stars: 11,
    href: 'https://github.com/alexrivera/dotfiles',
  },
];

export const languageDots: Record<string, string> = {
  Rust: '#dea584',
  Python: '#3572A5',
  TypeScript: '#3178c6',
  Swift: '#F05138',
  JavaScript: '#f1e05a',
  Shell: '#89e051',
  Dart: '#00B4AB',
};
