const formats = new Set(["Screening poster", "Social crop", "Title card"]);

export function draftRequest(form) {
  const title = String(form.get("title") ?? "").trim();
  const format = String(form.get("format") ?? "");
  const notes = String(form.get("notes") ?? "").trim();
  if (!title || title.length > 80) throw new Error("Enter a project name of 1 to 80 characters.");
  if (!formats.has(format)) throw new Error("Choose an available format.");
  if (notes.length > 300) throw new Error("Keep the notes at 300 characters or fewer.");
  return { title, format, notes };
}
