"use strict";

// Each illustration is an individual panel detail from its own issue.
// Use the story's stable save IDs so alternate endings keep their own art.
function ChronicleArt(book,node) {
  const cover = node==="cover";
  const {width,height,alt} = cover ? book.cover : book.scenes[node].art;
  const src = `panels/${book.id}/${node}.webp`;
  return `<img src="${src}" width="${width}" height="${height}" alt="${cover?"":alt}">`;
}
if (typeof module !== "undefined") module.exports = ChronicleArt;
