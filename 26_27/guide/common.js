const root = document.documentElement;
(() => {
  const get = (id) => document.getElementById(id);
  const theme = get('theme'),
    tint = get('tintButton'),
    panel = get('tintPanel'),
    strength = get('strength');
  // Share one hue between the swatch and both screen filters.
  function tintColours(name, hue, saturation, lightness) {
    return [name, `hsl(${hue} ${saturation}% ${lightness}%)`, `hsl(${hue} 84% 46%)`];
  }
  const colours = {
    cream: tintColours('Cream', 42, 100, 80),
    peach: tintColours('Peach', 20, 100, 79),
    rose: tintColours('Rose', 336, 100, 86),
    plum: tintColours('Lilac', 276, 95, 86),
    blue: tintColours('Sky blue', 208, 100, 82),
    aqua: tintColours('Aqua', 183, 68, 78),
    mint: tintColours('Mint', 144, 60, 80),
    lime: tintColours('Lime', 74, 73, 77),
  };
  const sizes = [85, 90, 100, 110, 120, 130, 140, 150, 175, 200];
  const read = (key, fallback) => {
    try {
      return localStorage.getItem('hdc-' + key) || fallback;
    } catch {
      return fallback;
    }
  };
  const save = (key, v) => {
    try {
      localStorage.setItem('hdc-' + key, v);
    } catch {}
  };
  let dark = read('theme', 'light') === 'dark',
    wash = read('colour', 'none'),
    size = Number(read('size', 100));
  if (!Object.hasOwn(colours, wash)) wash = 'none';
  if (size === 115 || size === 125) size = 120;
  if (!sizes.includes(size)) size = 100;
  strength.value = read('strength', '50');
  const buttons = [];
  for (const [id, [name, sample]] of Object.entries(colours)) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.setAttribute('aria-label', name);
    btn.title = name;
    btn.style.setProperty('--sample', sample);
    btn.dataset.wash = id;
    btn.onclick = () => {
      wash = id;
      render();
    };
    panel.querySelector('.swatches').append(btn);
    buttons.push(btn);
  }
  function render() {
    root.dataset.theme = dark ? 'dark' : 'light';
    theme.setAttribute('aria-pressed', String(dark));
    theme.title = dark ? 'Switch to light mode' : 'Switch to dark mode';
    const choice = colours[wash];
    if (choice) {
      root.dataset.wash = wash;
      root.style.setProperty('--wash', choice[1]);
      root.style.setProperty('--night', choice[2]);
    } else {
      delete root.dataset.wash;
      root.style.removeProperty('--wash');
      root.style.removeProperty('--night');
    }
    tint.title = choice ? 'Screen tint · ' + choice[0] : 'Screen tint';
    tint.setAttribute('aria-label', tint.title);
    buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.wash === wash)));
    root.style.setProperty('--opacity', strength.value / 100);
    get('level').value = strength.value + '%';
    strength.setAttribute('aria-valuetext', strength.value + '%');
    strength.disabled = !choice;
    root.style.setProperty('--reading-scale', String(size / 100));
    root.toggleAttribute('data-large-text', size >= 150);
    get('smaller').disabled = size === sizes[0];
    get('bigger').disabled = size === sizes.at(-1);
    get('normal').textContent = size + '%';
    get('normal').setAttribute('aria-label', 'Text size ' + size + '%. Reset to 100%');
    save('theme', root.dataset.theme);
    save('size', size);
    save('strength', strength.value);
    save('colour', wash);
  }
  function toggle(open) {
    panel.hidden = !open;
    tint.setAttribute('aria-expanded', String(open));
  }
  theme.onclick = () => {
    dark = !dark;
    render();
  };
  tint.onclick = () => toggle(panel.hidden);
  get('clearTint').onclick = () => {
    wash = 'none';
    render();
  };
  strength.oninput = render;
  get('smaller').onclick = () => {
    size = sizes[sizes.indexOf(size) - 1];
    render();
  };
  get('bigger').onclick = () => {
    size = sizes[sizes.indexOf(size) + 1];
    render();
  };
  get('normal').onclick = () => {
    size = 100;
    render();
  };
  for (const event of ['pointerdown', 'focusin'])
    document.addEventListener(event, (e) => {
      if (!panel.hidden && !panel.contains(e.target) && !tint.contains(e.target)) toggle(false);
    });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !panel.hidden) {
      toggle(false);
      tint.focus();
    }
  });
  render();
})();

// Print all sections, then restore exactly the panels the reader had open.
let previouslyClosed = null;
window.addEventListener('beforeprint', () => {
  if (previouslyClosed) return;
  document.body.dataset.printing = 'yes';
  previouslyClosed = document.querySelectorAll('details:not([open])');
  for (const panel of previouslyClosed) panel.open = true;
});
window.addEventListener('afterprint', () => {
  if (!previouslyClosed) return;
  for (const panel of previouslyClosed) panel.open = false;
  previouslyClosed = null;
  delete document.body.dataset.printing;
});

function reveal() {
  const target = document.getElementById(location.hash.slice(1));
  if (!target) return;
  for (let d = target.closest('details'); d; d = d.parentElement.closest('details')) d.open = true;
  requestAnimationFrame(() => target.scrollIntoView({ block: 'start' }));
}
addEventListener('hashchange', reveal);
reveal();
// Nested hints and worked examples can remain open independently.
const chapters = document.querySelectorAll('[data-chapter]');
for (const chapter of chapters) {
  chapter.addEventListener('toggle', () => {
    if (!chapter.open || document.body.dataset.printing || matchMedia('print').matches) return;
    for (const other of chapters) {
      if (other !== chapter) other.open = false;
    }
  });
}

const tasks = [...document.querySelectorAll('input[data-task]')];
function tick() {
  const count = tasks.filter((x) => x.checked).length;
  document.querySelector('#progress').textContent = count + ' of ' + tasks.length + ' steps complete';
  const bar = document.querySelector('progress');
  bar.max = tasks.length;
  bar.value = count;
}
for (const item of tasks) {
  const key = 'hdc26-' + item.dataset.task;
  try {
    item.checked = localStorage.getItem(key) === 'yes';
  } catch {}
  item.onchange = () => {
    tick();
    try {
      localStorage.setItem(key, item.checked ? 'yes' : 'no');
    } catch {}
  };
}
if (tasks.length) tick();
document.addEventListener('click', (e) => {
  const a = e.target.closest('a');
  if (a && a.hash && a.pathname === location.pathname && a.hash === location.hash) {
    e.preventDefault();
    reveal();
  }
});

// The SQL remains selectable when the clipboard is unavailable in local files.
for (const snippet of document.querySelectorAll('.practice-code')) {
  const tools = document.createElement('div'),
    copy = document.createElement('button'),
    note = document.createElement('span');
  tools.className = 'copy-sql';
  copy.type = 'button';
  copy.textContent = 'Copy SQL';
  note.setAttribute('role', 'status');
  copy.onclick = async () => {
    try {
      await navigator.clipboard.writeText(snippet.textContent);
      note.textContent = 'Copied. Run one statement at a time.';
    } catch {
      const range = document.createRange(),
        selection = window.getSelection();
      range.selectNodeContents(snippet);
      selection.removeAllRanges();
      selection.addRange(range);
      note.textContent = 'SQL selected. Press Ctrl+C or ⌘C to copy.';
    }
  };
  tools.append(copy, note);
  snippet.after(tools);
}
