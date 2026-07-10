export function slug(input: string): string {
  return input.toLowerCase().trim().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
}

export function sanitize(input: string): string {
  return input.replace(/[<>&"']/g, '');
}
