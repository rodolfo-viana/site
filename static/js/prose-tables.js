for (const table of document.querySelectorAll(".prose table:not(.table-scroll > table)")) {
  const wrapper = document.createElement("div");
  wrapper.className = "table-scroll";
  table.before(wrapper);
  wrapper.append(table);
}
