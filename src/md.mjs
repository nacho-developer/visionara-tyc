// El Markdown justo para los textos de `src/content/{en,es}/*.md`: títulos con
// ancla (`## Título {#ancla}`), párrafos, listas, tablas, notas (`> `), enlaces y
// negritas. Arriba, entre `---`, van el título, la fecha y la descripción.
const inline = text =>
  text
    .replace(/&(?!\w+;)/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');

const cells = row => row.replace(/^\||\|$/g, '').split('|').map(c => inline(c.trim()));

function blocks(lines) {
  let html = '';
  for (let i = 0; i < lines.length; ) {
    const line = lines[i];
    const take = test => {
      const found = [];
      while (i < lines.length && test(lines[i])) found.push(lines[i++]);
      return found;
    };
    if (!line.trim()) i++;
    else if (/^#{2,3} /.test(line)) {
      const [, marks, title, , id] = line.match(/^(#+) (.+?)( \{#([\w-]+)\})?$/);
      html += `<h${marks.length}${id ? ` id="${id}"` : ''}>${inline(title)}</h${marks.length}>`;
      i++;
    } else if (/^- /.test(line)) html += `<ul>${take(l => /^- /.test(l)).map(l => `<li>${inline(l.slice(2))}</li>`).join('')}</ul>`;
    else if (/^\d+\. /.test(line)) html += `<ol>${take(l => /^\d+\. /.test(l)).map(l => `<li>${inline(l.replace(/^\d+\. /, ''))}</li>`).join('')}</ol>`;
    else if (/^\|/.test(line)) {
      const [head, , ...rows] = take(l => /^\|/.test(l));
      const names = cells(head);
      html +=
        `<table role="table"><thead role="rowgroup"><tr role="row">${names.map(c => `<th scope="col" role="columnheader">${c}</th>`).join('')}</tr></thead><tbody role="rowgroup">` +
        rows
          .map(r => {
            const [first, ...rest] = cells(r);
            return `<tr role="row"><th scope="row" role="rowheader">${first}</th>${rest.map((c, n) => `<td role="cell" data-name="${names[n + 1]}">${c}</td>`).join('')}</tr>`;
          })
          .join('') +
        `</tbody></table>`;
    } else html += `<p>${inline(take(l => l.trim() && !/^(#{2,3} |- |\d+\. |\|)/.test(l)).join(' '))}</p>`;
  }
  return html;
}

/** `{ title, date, description, heading, lead, note, body, toc }`. Cambia `{palabra}` por `words[palabra]`. */
export function parse(source, words) {
  const [, head, rest] = source.match(/^---\n([\s\S]+?)\n---\n([\s\S]+)$/);
  const meta = Object.fromEntries(head.split('\n').map(l => [l.slice(0, l.indexOf(':')), l.slice(l.indexOf(':') + 1).trim()]));
  const text = rest.replace(/\{(\w+)\}/g, (all, word) => {
    if (!(word in words)) throw new Error(`No sé qué poner en ${all}`);
    return words[word];
  });
  const lines = text.trim().split('\n');
  const note = lines.filter(l => l.startsWith('>')).map(l => l.replace(/^> ?/, ''));
  const body = lines.filter(l => !l.startsWith('>'));
  const heading = body.shift().replace(/^# /, '');
  const start = body.findIndex(l => l.startsWith('## '));
  const lead = body.splice(0, start).join(' ').trim();
  const toc = body.filter(l => l.startsWith('## ')).map(l => l.match(/^## (.+?) \{#([\w-]+)\}$/).slice(1));
  return { ...meta, heading, lead: inline(lead), note: blocks(note), body: blocks(body), toc };
}
