export function publicPathToUrl(input?: string) {
  if (!input) return undefined;
  if (input.startsWith("public/")) return `/${input.slice("public/".length)}`;
  if (input.startsWith("/")) return input;
  return undefined;
}

export function isImagePath(input?: string) {
  if (!input) return false;
  return /\.(png|jpe?g|gif|webp|svg|avif)$/i.test(input);
}
