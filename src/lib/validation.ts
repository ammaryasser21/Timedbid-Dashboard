/** Basic email format check (same idea as elsewhere in the app). */
export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(value: string): boolean {
  return EMAIL_REGEX.test(value.trim());
}

/** Extra border/focus ring when a field has a validation error */
export function inputErrorClass(hasError: boolean): string {
  return hasError
    ? 'border-red-500 dark:border-red-400 focus:border-red-500 focus:ring-red-500/30'
    : '';
}
