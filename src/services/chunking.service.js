const MAX_CHARS = 500;

export function chunkPages(pages) {
  const chunks = [];

  for (const page of pages) {
    const lines = page.text.split("\n");
    let index = 0;
    let current = "";


     const title = page.text.split("\n").slice(0, 3).join(" ")

    for (const line of lines) {
      
      if (current !== "" && current.length + line.length > MAX_CHARS) {
        chunks.push({
          pageNumber: page.pageNumber,
          chunkIndex: index,
          text: current,
          title: title
        });
        index++;
        current = ""; 
      }

      current = current ? current + "\n" + line : line;
    }

    if (current !== "") {
      chunks.push({
        pageNumber: page.pageNumber,
        chunkIndex: index,
        text: current,
        title : title
      });
    }
  }

  return chunks;
}