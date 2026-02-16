import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const convertToCase = (text: string, caseType: string): string => {
  if (!text) return '';
  
  const words = text
    .replace(/([A-Z])/g, ' $1')
    .replace(/[-_./]/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map(w => w.toLowerCase());
  
  if (words.length === 0) return '';
  
  switch(caseType) {
    case 'camel':
      return words.map((w, i) => i === 0 ? w : w.charAt(0).toUpperCase() + w.slice(1)).join('');
    case 'pascal':
      return words.map(w => w.charAt(0).toUpperCase() + w.slice(1)).join('');
    case 'snake':
      return words.join('_');
    case 'kebab':
      return words.join('-');
    case 'constant':
      return words.join('_').toUpperCase();
    case 'dot':
      return words.join('.');
    case 'path':
      return words.join('/');
    case 'title':
      return words.map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
    default:
      return text;
  }
};