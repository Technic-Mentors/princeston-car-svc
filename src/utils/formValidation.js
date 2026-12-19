const invalidNameCharacters = /[^\p{L}\p{M}'’‘ -]/gu;
const validName = /^[\p{L}\p{M}]+(?:[ '’‘-][\p{L}\p{M}]+)*$/u;
const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const validLuggageDescription = /^[\p{L}\p{M}\p{N}\s,.'\/#()+-]+$/u;

export function sanitizeName(value) {
  return value.replace(invalidNameCharacters, "").slice(0, 60);
}

export function isValidName(value) {
  return validName.test(value.trim());
}

export function sanitizePhoneNumber(value) {
  return value.replace(/\D/g, "").slice(0, 15);
}

export function sanitizeFlightNumber(value) {
  return value.replace(/[^a-zA-Z0-9 -]/g, "").toUpperCase().slice(0, 12);
}

export function isValidPhoneNumber(value) {
  return /^\d{10,15}$/.test(value);
}

export function isValidEmail(value) {
  return validEmail.test(value.trim());
}

export function isValidLuggageDescription(value) {
  return !value.trim() || validLuggageDescription.test(value.trim());
}
