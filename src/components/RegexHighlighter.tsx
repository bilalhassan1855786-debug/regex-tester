"use client";

export default function RegexHighlighter({
  text,
  pattern,
  flags,
}: {
  text: string;
  pattern: string;
  flags: string;
}) {
  try {
    const regex = new RegExp(pattern, flags);
    const parts = text.split(regex);

    const matches = text.match(regex);

    if (!matches) return <pre className="whitespace-pre-wrap">{text}</pre>;

    let result: any[] = [];
    let lastIndex = 0;

    text.replace(regex, (match, offset) => {
      result.push(text.slice(lastIndex, offset));
      result.push(
        <span key={offset} className="bg-pink-600/40 text-pink-300 px-1">
          {match}
        </span>
      );
      lastIndex = offset + match.length;
      return match;
    });

    result.push(text.slice(lastIndex));

    return <pre className="whitespace-pre-wrap">{result}</pre>;
  } catch {
    return <pre className="text-red-400">Invalid Regex</pre>;
  }
}