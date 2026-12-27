interface SplitText {
  before: string;
  after: string;
}

export function splitAround(text: string, part: string): SplitText | undefined {
  const start = text.indexOf(part);
  if (part === "" || start === -1) return undefined;
  return {
    before: text.slice(0, start),
    after: text.slice(start + part.length),
  };
}
