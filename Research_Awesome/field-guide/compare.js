// Filter the published table in place so that links still work offline.
const table = document.querySelector('#results');
const rows = Array.from(table.tBodies[0].rows);
const filters = document.querySelector('.filters');
const label = document.querySelector('#subset');
const groups = new Set(rows.map(row => row.cells[0].textContent));
for (const group of [null, ...groups]) {
  const control = document.createElement('button');
  control.type = 'button';
  control.textContent = group === null ? filters.dataset.all : group + filters.dataset.unit;
  control.setAttribute('aria-pressed', String(group === null));
  control.addEventListener('click', () => {
    for (const row of rows) {
      row.hidden = group !== null && row.cells[0].textContent !== group;
    }
    for (const button of filters.children) {
      button.setAttribute('aria-pressed', String(button === control));
    }
    label.textContent = control.textContent;
  });
  filters.append(control);
}
