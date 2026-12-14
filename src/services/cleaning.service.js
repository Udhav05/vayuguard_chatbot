export function removeRepeatedLines(pages, minPages = 10) {
  const counts = new Map();

  
  for (const page of pages) {
    const lines = new Set(page.text.split("\n").map((l) => l.trim()));
    for (const line of lines) {
      counts.set(line, (counts.get(line) ?? 0) + 1);
    }
  }


  const noise = new Set(
    [...counts].filter(([line, n]) => n >= minPages).map(([line]) => line)
  );
  console.log("Removed lines:", [...noise]);

  return pages.map((page) => ({
    pageNumber: page.pageNumber,
    text: page.text.split("\n").filter((l) => !noise.has(l.trim())).join("\n"),
  }));
}