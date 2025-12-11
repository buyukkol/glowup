export type PasswordRules = {
  minLength: boolean;
  hasLetter: boolean;
  hasNumber: boolean;
};

export function getPasswordRules(password: string): PasswordRules {
  return {
    minLength: password.length >= 8,
    hasLetter: /[A-Za-z]/.test(password),
    hasNumber: /\d/.test(password)
  };
}

export function isPasswordValid(password: string): boolean {
  const r = getPasswordRules(password);
  return r.minLength && r.hasLetter && r.hasNumber;
}
