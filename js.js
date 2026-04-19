let dragTarget = null;
let dragOffsetX = 0;
let dragOffsetY = 0;

document.addEventListener('pointerdown', (event) => {
  const target = event.target.closest('.draggable');
  if (!target) return;

  dragTarget = target;
  const rect = target.getBoundingClientRect();
  dragOffsetX = event.clientX - rect.left;
  dragOffsetY = event.clientY - rect.top;

  dragTarget.classList.add('dragging');
  event.preventDefault();
});

document.addEventListener('pointermove', (event) => {
  if (!dragTarget) return;

  dragTarget.style.left = `${event.clientX - dragOffsetX}px`;
  dragTarget.style.top = `${event.clientY - dragOffsetY}px`;
});

document.addEventListener('pointerup', () => {
  if (!dragTarget) return;

  dragTarget.classList.remove('dragging');
  dragTarget = null;
});

document.addEventListener('pointercancel', () => {
  if (!dragTarget) return;

  dragTarget.classList.remove('dragging');
  dragTarget = null;
});


