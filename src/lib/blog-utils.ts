function stripCodeBlocks(content: string): string {
  return content.replace(/```[\s\S]*?```/g, " ");
}

export function countWords(content: string): number {
  const cleaned = stripCodeBlocks(content)
    .replace(/[`*_#>\-|~[\]()]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return cleaned ? cleaned.split(/\s+/).length : 0;
}

export function estimateReadTime(content: string, isChinese = false): number {
  if (!content.trim()) return 1;
  const prose = stripCodeBlocks(content);
  if (isChinese) {
    const cjkChars = (prose.match(/[\u4e00-\u9fff]/g) || []).length;
    const nonCjk = prose
      .replace(/[\u4e00-\u9fff]/g, " ")
      .replace(/[^\w]+/g, " ")
      .trim();
    const enWords = nonCjk ? nonCjk.split(/\s+/).filter(Boolean).length : 0;
    return Math.max(1, Math.ceil(cjkChars / 450 + enWords / 200));
  }
  return Math.max(1, Math.ceil(countWords(content) / 200));
}

export function formatBlogDate(
  dateStr: string,
  isChinese: boolean,
  options?: Intl.DateTimeFormatOptions
): string {
  const normalized = /^\d{4}-\d{2}-\d{2}$/.test(dateStr)
    ? `${dateStr}T00:00:00Z`
    : dateStr;
  const date = new Date(normalized);
  return date.toLocaleDateString(isChinese ? "zh-CN" : "en-US", {
    timeZone: "UTC",
    ...options,
  });
}
