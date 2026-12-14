// Mirror llff_check.py's public baseline split, including Python's ties-to-even rounding.
function splitCameras(names, views) {
  if (![3, 6, 9].includes(views)) throw new Error('Choose 3, 6 or 9 training views.');
  const stem = name => name.split('.')[0];
  if (names.some(name => !/^[^./\\\x00]+\.[^./\\\x00]+$/u.test(name))) {
    throw new Error('Use plain image filenames with one extension and no folder paths.');
  }
  if (new Set(names.map(stem)).size !== names.length) {
    throw new Error('Check for duplicate camera names, including images with different extensions.');
  }
  const compare = (a, b) => {
    const left = Array.from(stem(a)), right = Array.from(stem(b));
    for (let i = 0; i < Math.min(left.length, right.length); i++) {
      const delta = left[i].codePointAt(0) - right[i].codePointAt(0);
      if (delta) return delta;
    }
    return left.length - right.length;
  };
  const registered = [...names].sort(compare);
  const test = registered.filter((_, i) => i % 8 === 0);
  const pool = registered.filter((_, i) => i % 8 !== 0);
  if (pool.length < views) throw new Error('Too few registered cameras after reserving the test views.');
  const train = Array.from({length: views}, (_, i) => {
    const value = i * (pool.length - 1) / (views - 1);
    const lower = Math.floor(value);
    return pool[value - lower === 0.5 && lower % 2 === 0 ? lower : Math.round(value)];
  });
  return {
    reference: 'DCVL-3D/DropGaussian_release@c13da4aaddfed432fb556fdcf5d1d028b967ada8',
    views, registered, train, test
  };
}

const form = document.querySelector('#builder form');
const output = form.querySelector('output');
const download = form.querySelector('a[download]');
function clearResult() {
  if (download.hasAttribute('href')) URL.revokeObjectURL(download.href);
  download.removeAttribute('href');
  download.hidden = true;
  output.textContent = '';
}
form.addEventListener('input', clearResult);
form.querySelector('[data-example]').addEventListener('click', () => {
  clearResult();
  form.elements.cameras.value = Array.from({length: 24}, (_, i) =>
    'example_' + String(i).padStart(2, '0') + '.jpg').join('\n');
});
form.addEventListener('submit', event => {
  event.preventDefault();
  clearResult();
  try {
    const names = form.elements.cameras.value.split(/\r?\n/).map(v => v.trim()).filter(Boolean);
    const data = splitCameras(names, Number(form.elements.views.value));
    output.textContent = 'Training (' + data.train.length + ') · ' + data.train.join(', ') +
      '\nTest (' + data.test.length + ') · ' + data.test.join(', ');
    const blob = new Blob([JSON.stringify(data, null, 2) + '\n'], {type: 'application/json'});
    download.href = URL.createObjectURL(blob);
    download.hidden = false;
  } catch (error) {
    output.textContent = error.message;
  }
});
document.querySelector('#builder').hidden = false;
