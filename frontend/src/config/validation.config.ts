/**
 * Validation Configuration
 * Define validation rules for different input types
 */

export interface ValidationRules {
  email: RegExp;
  password: RegExp;
  phone: RegExp;
  url: RegExp;
  noSpecialChars: RegExp;
}

export const validationRules: ValidationRules = {
  email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  password: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
  phone: /^[+]?[(]?[0-9]{1,4}[)]?[-\s.]?[(]?[0-9]{1,4}[)]?[-\s.]?[0-9]{1,9}$/,
  url: /^https?:\/\/.+/,
  noSpecialChars: /^[a-zA-Z0-9\s\-_.]+$/,
};

export const validationMessages = {
  email: 'Please enter a valid email address',
  password: 'Password must be at least 8 characters with uppercase, lowercase, number, and special character',
  phone: 'Please enter a valid phone number',
  url: 'Please enter a valid URL',
  noSpecialChars: 'Only letters, numbers, spaces, hyphen, underscore and dot are allowed',
  required: 'This field is required',
  minLength: 'Minimum length is {min} characters',
  maxLength: 'Maximum length is {max} characters',
};
