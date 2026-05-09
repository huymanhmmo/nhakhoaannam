/**
 * Extract H2/H3 headings from HTML string and generate anchor IDs.
 * Used to build Table of Contents and inject id attributes into HTML.
 */
export interface Heading {
  id: string;
  text: string;
  level: number;
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[àáạảãâầấậẩẫăằắặẳẵ]/g, "a")
    .replace(/[èéẹẻẽêềếệểễ]/g, "e")
    .replace(/[ìíịỉĩ]/g, "i")
    .replace(/[òóọỏõôồốộổỗơờớợởỡ]/g, "o")
    .replace(/[ùúụủũưừứựửữ]/g, "u")
    .replace(/[ỳýỵỷỹ]/g, "y")
    .replace(/đ/g, "d")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export function extractHeadings(html: string): Heading[] {
  const regex = /<h([23])[^>]*>(.*?)<\/h[23]>/gi;
  const headings: Heading[] = [];
  let match;
  while ((match = regex.exec(html)) !== null) {
    const level = parseInt(match[1], 10);
    // Strip HTML tags from heading text
    const text = match[2].replace(/<[^>]+>/g, "").trim();
    const id = slugify(text);
    headings.push({ id, text, level });
  }
  return headings;
}

/**
 * Inject id attributes into H2/H3 tags for anchor navigation.
 */
export function injectHeadingIds(html: string): string {
  const usedIds: Record<string, number> = {};
  return html.replace(/<h([23])([^>]*)>(.*?)<\/h[23]>/gi, (_, level, attrs, content) => {
    const text = content.replace(/<[^>]+>/g, "").trim();
    let id = slugify(text);
    if (usedIds[id]) {
      usedIds[id]++;
      id = `${id}-${usedIds[id]}`;
    } else {
      usedIds[id] = 1;
    }
    return `<h${level}${attrs} id="${id}">${content}</h${level}>`;
  });
}
