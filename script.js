// Draw a trefoil once at high resolution. Each strand circles the same
// path at a different phase. The additive blend lights up the crossings.
function drawKnot(canvas) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const { sin, cos, PI } = Math;
  const tau = PI * 2;
  const strands = 110;
  const steps = 480;
  const ax = .31, ay = -.42, az = 1.35;
  const ca = cos(ax), sa = sin(ax), cb = cos(ay), sb = sin(ay), cc = cos(az), sc = sin(az);

  ctx.save();
  ctx.translate(555, 475);
  const color = ctx.createLinearGradient(-410, -300, 345, 350);
  color.addColorStop(0, '#537dff');
  color.addColorStop(.28, '#28c7ff');
  color.addColorStop(.53, '#2156ff');
  color.addColorStop(.78, '#5532ff');
  color.addColorStop(1, '#ac85ff');
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.45;
  ctx.lineCap = 'round';
  ctx.globalCompositeOperation = 'lighter';

  for (let i = 0; i < strands; i++) {
    const phase = tau * i / strands;
    ctx.beginPath();
    for (let j = 0; j <= steps; j++) {
      const t = j * tau / steps;
      const radius = 1.42 + .7 * cos(3*t) + .51 * cos(phase + t);
      const x = radius * cos(2*t), y = radius * sin(2*t);
      const z = .87 * sin(3*t) + .51 * sin(phase + t);
      const yp = y*ca - z*sa, zp = y*sa + z*ca;
      const xp = x*cb + zp*sb, depth = zp*cb - x*sb;
      const u = (xp*cc - yp*sc) * 184, v = (xp*sc + yp*cc) * 184;
      ctx.lineTo(u, v);
      if (j % 8 === 0 && j > 0) {
        ctx.globalAlpha = .15 + .83 * ((depth + 2.35) / 4.7) ** 1.7;
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(u, v);
      }
    }
  }
  ctx.restore();
}


document.querySelector('#year').textContent = new Date().getFullYear();

// Navigation and project notes remain available when JavaScript is off.
const toggle = document.querySelector('.toggle');
const mast = document.querySelector('.mast');
function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  mast.classList.toggle('expanded', open);
}
toggle.hidden = false;
mast.classList.add('enhanced');
toggle.addEventListener('click', () => setMenu(!mast.classList.contains('expanded')));
document.addEventListener('click', event => {
  if (!toggle.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && mast.classList.contains('expanded')) {
    setMenu(false);
    toggle.focus();
  }
});
mast.addEventListener('focusout', event => {
  if (event.relatedTarget && !mast.contains(event.relatedTarget)) setMenu(false);
});

const dialog = document.querySelector('dialog');
if (typeof dialog.showModal === 'function') {
  const panel = dialog.querySelector('.project-info');
  dialog.querySelector('.close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  for (const project of document.querySelectorAll('.project')) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'text-link detail';
    button.innerHTML = 'Project details <svg aria-hidden="true"><use href="#external"/></svg>';
    button.setAttribute('aria-label', 'Project details for ' + project.querySelector('h3').textContent);
    button.setAttribute('aria-haspopup', 'dialog');
    const notes = project.querySelector('.more');
    const content = project.querySelector('.body');
    notes.hidden = true;
    content.append(button);
    button.addEventListener('click', () => {
      const details = content.cloneNode(true);
      details.querySelector('.more').hidden = false;
      dialog.setAttribute('aria-label', details.querySelector('h3').textContent);
      details.querySelector('button').remove();
      panel.replaceChildren(project.querySelector('.art').cloneNode(true), details);
      dialog.showModal();
      dialog.scrollTop = 0;
    });
  }
}

const skillToggle = document.querySelector('.skill-toggle');
const groups = Array.from(document.querySelectorAll('#skill-groups details'));
function updateToggleLabel() {
  skillToggle.textContent = groups.every(group => group.open) ? 'Collapse all' : 'Expand all';
}
skillToggle.addEventListener('click', () => {
  const expand = !groups.every(group => group.open);
  for (const group of groups) group.open = expand;
  updateToggleLabel();
});
for (const group of groups) group.addEventListener('toggle', updateToggleLabel);
updateToggleLabel();
skillToggle.hidden = false;

const artwork = document.querySelector('.sculpture');
artwork.hidden = false;
drawKnot(artwork.querySelector('canvas'));
