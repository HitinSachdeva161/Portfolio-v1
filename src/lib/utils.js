// Utility function for className merging (similar to clsx + tailwind-merge)
export function cn(...inputs) {
  const classes = inputs
    .filter(Boolean)
    .map(input => {
      if (typeof input === 'string') return input;
      if (Array.isArray(input)) return input.filter(Boolean).join(' ');
      if (typeof input === 'object') {
        return Object.entries(input)
          .filter(([_, value]) => value)
          .map(([key]) => key)
          .join(' ');
      }
      return '';
    })
    .join(' ')
    .split(' ')
    .filter(Boolean)
    .join(' ');
  
  return classes;
}

