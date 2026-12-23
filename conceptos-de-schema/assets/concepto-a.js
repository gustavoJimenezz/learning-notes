const bar = document.querySelector('.a-bar');
const links = [...bar.querySelectorAll('a')];
const scenes = links.map((link) =>
  document.getElementById(link.getAttribute('href').slice(1)),
);
const update = () => {
  const line = bar.offsetHeight + 1;
  const tops = scenes.map((scene) => scene.getBoundingClientRect().top);
  const end = document.querySelector('.cs-footer').getBoundingClientRect().top;
  const atEnd =
    scrollY > 0 &&
    scrollY + innerHeight >= document.documentElement.scrollHeight - 2;

  links.forEach((link, index) => {
    const isLast = index === links.length - 1;
    // The last scene is read when the page ends, not when it reaches the bar.
    const next = isLast
      ? Math.max(end - innerHeight, tops[index] + 1)
      : tops[index + 1];
    const length = next - tops[index];
    const read = atEnd
      ? 1
      : Math.min(1, Math.max(0, (line - tops[index]) / length));
    link.style.setProperty('--read', read);
    const isCurrent = atEnd ? isLast : read > 0 && read < 1;
    if (isCurrent) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
};

let isScheduled = false;
addEventListener(
  'scroll',
  () => {
    if (isScheduled) return;
    isScheduled = true;
    requestAnimationFrame(() => {
      isScheduled = false;
      update();
    });
  },
  { passive: true },
);
addEventListener('resize', update);
update();

// Steps of the cycle: the wheel moves them only while the mouse is over one.
const strip = document.querySelector('.a-strip');
const steps = [...strip.querySelectorAll('li')];
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const GESTURE_PAUSE = 200;
const LINE_HEIGHT = 40;

let target = 0;
let position = 0;
let isGliding = false;
let lastWheel = -Infinity;
let startedOnStep = false;
let hasMovedSteps = false;

const getEnd = () => strip.scrollWidth - strip.clientWidth;

const markStep = () => {
  const end = getEnd();
  const progress = end > 0 ? strip.scrollLeft / end : -1;
  const active = Math.min(
    steps.length - 1,
    Math.floor(progress * steps.length),
  );
  steps.forEach((step, index) =>
    step.classList.toggle('a-now', index === active),
  );
};

const glide = () => {
  const rest = target - position;
  position = Math.abs(rest) < 1 ? target : position + rest * 0.2;
  strip.scrollLeft = position;
  isGliding = position !== target;
  if (isGliding) requestAnimationFrame(glide);
};

// A gesture belongs to the place where it started, so the steps never catch a
// scroll of the page that happens to bring them under the mouse.
addEventListener(
  'wheel',
  (event) => {
    const isOnStep = Boolean(event.target.closest?.('.a-strip li'));
    if (event.timeStamp - lastWheel > GESTURE_PAUSE) {
      startedOnStep = isOnStep;
      hasMovedSteps = false;
    }
    lastWheel = event.timeStamp;

    const isSideways =
      event.shiftKey || Math.abs(event.deltaX) > Math.abs(event.deltaY);
    if (!isOnStep || !startedOnStep || event.ctrlKey || isSideways) return;

    if (!isGliding) target = position = strip.scrollLeft;
    const unit = [1, LINE_HEIGHT, strip.clientWidth][event.deltaMode];
    const next = Math.min(getEnd(), Math.max(0, target + event.deltaY * unit));
    // Nothing left in this direction: the next gesture moves the page. The one
    // that got here stops, so a fast spin does not jump over the last step.
    if (Math.abs(next - target) < 1) {
      if (hasMovedSteps) event.preventDefault();
      return;
    }

    event.preventDefault();
    hasMovedSteps = true;
    target = next;
    if (reducedMotion.matches) {
      strip.scrollLeft = position = target;
    } else if (!isGliding) {
      isGliding = true;
      requestAnimationFrame(glide);
    }
  },
  { passive: false },
);

strip.addEventListener('scroll', markStep, { passive: true });
addEventListener('resize', markStep);
markStep();
