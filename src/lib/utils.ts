import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';



/**
 * Combines multiple class names and resolves conflicting Tailwind styles.
 */

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}