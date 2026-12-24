(() => {
  "use strict";
  const root = document.getElementById("film-lookup");
  if (!root) return;
  const normalize = value => value.normalize("NFKC").toLowerCase()
    .replace(/[ぁ-ゖ]/g, c => String.fromCharCode(c.charCodeAt(0) + 96))
    .replace(/[\s‐‑–—−・_\-./]/g, "");
  const terms = [];
  for (const table of document.querySelectorAll("#film-lookup ~ table")) {
    if (!table.tHead) continue;
    const headings = Array.from(table.tHead.rows[0].cells, cell => cell.textContent.trim());
    const glossary = headings[1] === "English" && headings[2] === "日本語";
    for (const row of table.tBodies[0].rows) {
      if (!glossary) {
        Array.from(row.cells).forEach((cell, i) => { if (i) cell.dataset.label = headings[i]; });
        continue;
      }
      const parts = Array.from(row.cells, cell => cell.textContent.trim());
      if (parts.length !== 4) continue;
      row.cells[1].lang = "en";
      row.cells[2].lang = "ja";
      row.id = "shot-term-" + (terms.length + 1);
      terms.push({id:row.id, parts, fields:parts.map(normalize)});
    }
  }
  if (!terms.length) return;
  const label = document.createElement("label");
  label.textContent = "查术语　中文 / English / 日本語";
  label.htmlFor = "film-word";
  const field = document.createElement("input");
  field.type = "search";
  field.id = label.htmlFor;
  field.autocomplete = "off";
  field.spellcheck = false;
  field.placeholder = "例如　过肩、OTS、肩越し";
  const result = document.createElement("output");
  result.setAttribute("aria-live","polite");
  const list = document.createElement("ul");
  list.setAttribute("aria-label","匹配的术语");
  function search() {
    const q = normalize(field.value);
    list.textContent = "";
    if (!q) {
      result.textContent = "共 " + terms.length + " 组。选中结果可跳到表内查看。";
      return;
    }
    const hits = terms.filter(({fields}) => fields.some(t => t.includes(q)));
    const rank = item => {
      const names = item.fields.slice(0,3);
      if (names.some(name => name.split(/[、（）]/).includes(q))) return 0;
      if (names.some(name => name.startsWith(q))) return 1;
      return names.some(name => name.includes(q)) ? 2 : 3;
    };
    hits.sort((a,b) => rank(a) - rank(b));
    result.textContent = hits.length ? "找到 " + hits.length + " 组，点词名跳到原文。" : "没有匹配项，可以试试较短的词。";
    for (const {id,parts} of hits) {
      const li = document.createElement("li");
      const link = document.createElement("a");
      link.href = "#" + id;
      link.textContent = parts.slice(0,3).join(" · ");
      link.addEventListener("click", () => field.blur());
      const detail = document.createElement("span");
      detail.textContent = parts[3];
      li.append(link, detail);
      list.append(li);
    }
    list.scrollTop = 0;
  }
  root.append(label,field,result,list);
  root.hidden = false;
  field.addEventListener("input", search);
  search();
  if (/^#shot-term-\d+$/.test(location.hash)) {
    const row = document.getElementById(location.hash.slice(1));
    if (row) row.scrollIntoView();
  }
})();
