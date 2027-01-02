// Native disclosures handle a tap or a key press if scripts are unavailable.
const figure = document.querySelector('.history');
const scroller = figure.querySelector('.pan');
let pinned = null;
let pending;

function show(point) {
  clearTimeout(pending);
  const current = figure.querySelector('[open]');
  if (current && current !== point) current.open = false;
  if (point) point.open = true;
}

function dismiss() {
  pinned = null;
  show(null);
}

// On a narrow screen, reserve the actual height of the note below the plot.
const sizeNote = new ResizeObserver(entries => {
  for (const {target} of entries) {
    if (target.offsetHeight) figure.style.setProperty('--note-height', target.offsetHeight + 'px');
  }
});

for (const point of figure.querySelectorAll('.checkpoint')) {
  const control = point.querySelector('summary');
  const label = point.querySelector('.event');
  sizeNote.observe(point.querySelector('.annotation'));

  // Passing across an intervening stem on the way to a link should not swap notes.
  function preview(event) {
    if (event.pointerType !== 'mouse' || pinned || point.open || figure.querySelector(':focus-visible')) return;
    clearTimeout(pending);
    if (figure.querySelector('[open]')) pending = setTimeout(() => show(point), 130);
    else show(point);
  }
  control.addEventListener('pointerenter', preview);
  control.addEventListener('pointermove', preview);
  control.addEventListener('pointerleave', () => clearTimeout(pending));
  control.addEventListener('focus', () => {
    if (!control.matches(':focus-visible')) return;
    pinned = null;
    show(point);
    label.scrollIntoView({block:'nearest', inline:'nearest'});
  });
  control.addEventListener('click', event => {
    event.preventDefault();
    if (pinned === point) return dismiss();
    pinned = point;
    show(point);
  });
}

figure.addEventListener('pointerleave', () => {
  if (!pinned && !figure.matches(':focus-within')) pending = setTimeout(dismiss, 120);
});
figure.addEventListener('pointerenter', () => clearTimeout(pending));
figure.addEventListener('focusout', event => {
  if (!figure.contains(event.relatedTarget)) dismiss();
});
document.addEventListener('pointerdown', event => {
  if (!event.target.closest('.checkpoint')) dismiss();
});
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  const current = figure.querySelector('[open]');
  if (current?.contains(document.activeElement)) current.querySelector('summary').focus({preventScroll:true});
  dismiss();
});

// Start at the most recent work on phones.
scroller.scrollLeft = scroller.scrollWidth;
