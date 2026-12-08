type ValidatedName = { value: string } | { error: string };

export function validateName(input: unknown): ValidatedName {
  if (typeof input !== 'string') {
    return { error: 'Name must be a string' };
  }

  const value = input.trim();
  if (value.length === 0) {
    return { error: 'Name cannot be blank' };
  }
  return { value };
}
