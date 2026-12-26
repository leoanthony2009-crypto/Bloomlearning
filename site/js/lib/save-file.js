// Hands a generated file to the browser. A preview host can supply its own saver on window.bloomSaveFile.
export async function saveFile(filename, blob) {
  if (window.bloomSaveFile) return window.bloomSaveFile(filename, blob);
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a'); a.href = url; a.download = filename; document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
}
