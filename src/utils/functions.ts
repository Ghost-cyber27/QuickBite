export function shorten(text: string) {
  return text.length > 20 ? text.slice(0, 25) + "..." : text;
}

// create functions involving database
