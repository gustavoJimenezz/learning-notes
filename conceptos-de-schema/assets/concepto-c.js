const books = [...document.querySelectorAll('.c-book')];
const spines = books.map((book) => book.querySelector('.c-spine'));
const isShelf = matchMedia('(min-width: 900px)');

const open = (index) => {
  books.forEach((book, position) => {
    book.classList.toggle('c-opened', position === index);
    spines[position].setAttribute('aria-expanded', position === index);
  });
};

/** Opens the book that holds the address; unknown addresses open the first. */
const openFromAddress = () => {
  const target = document.getElementById(
    decodeURIComponent(location.hash.slice(1)),
  );
  const index = books.findIndex((book) => book.contains(target));
  open(Math.max(0, index));
  if (index < 0) return;
  const panel = books[index].querySelector('.c-panel');
  if (isShelf.matches) {
    // Only the panel moves: scrollIntoView would also push the page and shelf.
    const offset =
      target.getBoundingClientRect().top - panel.getBoundingClientRect().top;
    panel.scrollTop = target === panel ? 0 : panel.scrollTop + offset - 32;
    panel.closest('.c-shelf').scrollTo(0, 0);
    scrollTo(0, 0);
  } else {
    (target === panel ? spines[index] : target).scrollIntoView();
  }
};

const go = (index) => {
  history.pushState(null, '', spines[index].getAttribute('href'));
  openFromAddress();
};

document.querySelectorAll('.c-spine, .c-next').forEach((link) =>
  link.addEventListener('click', (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    const index = spines.findIndex(
      (spine) => spine.getAttribute('href') === link.getAttribute('href'),
    );
    go(index);
    // The link used is now out of view: continue from the part just opened.
    if (link.matches('.c-next')) {
      spines[index].focus({ preventScroll: true });
    }
  }),
);

addEventListener('keydown', (event) => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  const move = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
  if (!move) return;
  const current = books.findIndex((book) => book.matches('.c-opened'));
  const next = current + move;
  if (next < 0 || next >= books.length) return;
  event.preventDefault();
  go(next);
  spines[next].focus({ preventScroll: true });
});

history.scrollRestoration = 'manual';
addEventListener('popstate', () => requestAnimationFrame(openFromAddress));
// The browser makes its own jump to the address once the page has loaded.
addEventListener('load', () => requestAnimationFrame(openFromAddress));

/** Shows one item at a time and keeps its button pressed. */
const picker = (list, buttons, onPick) => {
  const items = [...list.children];
  const pick = (index) => {
    items.forEach((item, position) =>
      item.classList.toggle('c-picked', position === index),
    );
    buttons.forEach((button, position) =>
      button.setAttribute('aria-pressed', position === index),
    );
    onPick?.(index);
  };
  buttons.forEach((button, index) =>
    button.addEventListener('click', () => pick(index)),
  );
  list.setAttribute('aria-live', 'polite');
  pick(0);
  return pick;
};

const makeButton = (label) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = label;
  return button;
};

const itemName = (item) =>
  item.querySelector('strong').textContent.replace(':', '');

const approaches = document.querySelector('#enfoques-lista');
const choices = document.createElement('div');
choices.className = 'c-choices';
choices.append(...[...approaches.children].map((i) => makeButton(itemName(i))));
approaches.before(choices);
picker(approaches, [...choices.children]);

/** Step boxes inside ciclo-sdd.png, in pixels: x, y, width, height. */
const STEPS = [
  [567, 24, 421, 175],
  [1076, 178, 424, 176],
  [1061, 426, 455, 176],
  [1033, 678, 429, 167],
  [615, 823, 364, 168],
  [118, 670, 475, 177],
  [51, 421, 459, 177],
  [83, 169, 364, 179],
];

const cycle = document.querySelector('#ciclo-lista');
const map = document.querySelector('.c-map');
const spots = [...cycle.children].map((item, index) => {
  const [x, y, width, height] = STEPS[index];
  const spot = makeButton('');
  spot.setAttribute('aria-label', `Paso ${index + 1}: ${itemName(item)}`);
  spot.style.left = `${(x / 1536) * 100}%`;
  spot.style.top = `${(y / 1024) * 100}%`;
  spot.style.width = `${(width / 1536) * 100}%`;
  spot.style.height = `${(height / 1024) * 100}%`;
  return spot;
});
map.append(...spots);

const controls = document.createElement('div');
controls.className = 'c-steps';
const previous = makeButton('Anterior');
const following = makeButton('Siguiente');
const position = document.createElement('span');
controls.append(previous, following, position);
cycle.after(controls);

// The cycle has no end: after the last step comes the first one again.
let step = 0;
const pickStep = picker(cycle, spots, (index) => {
  step = index;
  position.textContent = `Paso ${index + 1} de ${spots.length}`;
});
previous.onclick = () => pickStep((step + spots.length - 1) % spots.length);
following.onclick = () => pickStep((step + 1) % spots.length);

openFromAddress();
