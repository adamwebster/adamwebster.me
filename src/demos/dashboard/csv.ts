type Cell = string | number;

function escape(cell: Cell) {
  let text = String(cell);
  // Stops a spreadsheet from running typed text as a formula.
  if (typeof cell === 'string' && /^[=+\-@\t\r]/.test(text)) text = `'${text}`;
  return /[",\r\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
}

export const toCsv = (rows: Cell[][]) =>
  rows.map(row => row.map(escape).join(',')).join('\r\n');

/** Saves the rows as a file, entirely in the browser. */
export function downloadCsv(name: string, rows: Cell[][]) {
  const url = URL.createObjectURL(
    new Blob([toCsv(rows)], { type: 'text/csv;charset=utf-8' }),
  );
  const link = document.createElement('a');
  link.href = url;
  link.download = name;
  link.click();
  // Freed after the browser has had time to start the download.
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
