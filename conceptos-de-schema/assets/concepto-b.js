const stage = document.querySelector('.b-stage');
const frames = [...stage.querySelectorAll('.b-frame')];
const names = [...stage.querySelectorAll('.b-names li')];
const links = [...stage.querySelectorAll('.b-nav a')];
const sections = links.map((link) =>
  document.getElementById(link.getAttribute('href').slice(1)),
);
// Every text block says which frame belongs to it; the last one passed wins.
const cues = [...document.querySelectorAll('[data-cue]')];
const camera = stage.querySelector('.b-camera');
const scene = camera.querySelector('div');
const light = camera.querySelector('span');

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
const WHOLE = [0, 0, 1536, 1024];

const lastPassed = (elements, line) =>
  elements.findLastIndex(
    (element) => element.getBoundingClientRect().top <= line,
  );

const aim = (step) => {
  const [x, y, width, height] = step ? STEPS[step - 1] : WHOLE;
  const room = step ? 0.7 : 0.94;
  const { clientWidth, clientHeight } = camera;
  const scale = Math.min(
    (clientWidth * room) / width,
    (clientHeight * room) / height,
  );
  const left = clientWidth / 2 - (x + width / 2) * scale;
  const top = clientHeight / 2 - (y + height / 2) * scale;
  scene.style.setProperty(
    '--camera',
    `translate(${left}px, ${top}px) scale(${scale})`,
  );
  light.classList.toggle('b-lit', Boolean(step));
  if (step) {
    light.style.left = `${x - 8}px`;
    light.style.top = `${y - 8}px`;
    light.style.width = `${width + 16}px`;
    light.style.height = `${height + 16}px`;
  }
};

const update = () => {
  const cueIndex = lastPassed(cues, innerHeight * 0.55);
  const cue = cues[cueIndex];
  const [frame, item] = (cue?.dataset.cue ?? 'index').split(':');

  stage.classList.toggle('b-showing', frame !== 'index');
  frames.forEach((element) =>
    element.classList.toggle('b-on', element.dataset.frame === frame),
  );
  names.forEach((name, index) =>
    name.classList.toggle('b-active', index + 1 === Number(item)),
  );
  cues.forEach((element) =>
    element.classList.toggle('b-active', element === cue),
  );
  if (frame === 'cycle') aim(Number(item));

  const section = lastPassed(sections, innerHeight * 0.55);
  links.forEach((link, index) => {
    if (index === section) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
};

let isScheduled = false;
const schedule = () => {
  if (isScheduled) return;
  isScheduled = true;
  requestAnimationFrame(() => {
    isScheduled = false;
    update();
  });
};
addEventListener('scroll', schedule, { passive: true });
addEventListener('resize', schedule);
update();
