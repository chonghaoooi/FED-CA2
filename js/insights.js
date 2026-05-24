//File name: insights.js
//Ooi Chong Hao DIT/FT/1A/04 P2523330

document.getElementById('year').textContent = new Date().getFullYear();//TO change the year into the footer

// Interactive Demo templates
const componentTemplates = {
    button: `
    <h5 class="mb-3">Bootstrap Buttons</h5>
    <div class="d-flex flex-wrap gap-2">
      <button class="btn btn-primary"><i class="bi bi-lightning-fill me-1"></i>Primary</button>
      <button class="btn btn-secondary">Secondary</button>
      <button class="btn btn-success">Success</button>
      <button class="btn btn-warning">Warning</button>
      <button class="btn btn-danger">Danger</button>
      <button class="btn btn-outline-info">Outline</button>
    </div>
    <p class="mt-3 text-secondary small">Tip: try focus/hover states and see built-in spacing utilities in action.</p>
  `,
    card: `
    <h5 class="mb-3">Bootstrap Card</h5>
    <div class="card" style="max-width: 360px; border:1px solid var(--outline); background: rgba(255,255,255,.04)">
      <div class="card-header" style="background-image:linear-gradient(135deg,var(--neon-pink),var(--neon-orange)); color:#111; font-weight:700">
        <i class="bi bi-star-fill me-1"></i> Featured
      </div>
      <div class="card-body">
        <h6 class="card-title">Card Title</h6>
        <p class="card-text text-secondary">Cards are flexible content containers with headers, footers, and many variants.</p>
        <button class="btn btn-neon btn-sm">Learn More</button>
      </div>
    </div>
    <p class="mt-3 text-secondary small">Cards + utilities = quick, consistent content blocks.</p>
  `,
    alert: `
    <h5 class="mb-3">Bootstrap Alerts</h5>
    <div class="alert alert-success alert-dismissible fade show" role="alert">
      <i class="bi bi-check-circle me-1"></i><strong>Success!</strong> You triggered an alert.
      <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    </div>
    <div class="alert alert-warning" role="alert">
      <i class="bi bi-exclamation-triangle me-1"></i><strong>Heads up!</strong> This is a warning alert.
    </div>
    <p class="mt-3 text-secondary small">Use contextual classes for different meanings and dismissible behavior.</p>
  `,
    modal: `
    <h5 class="mb-3">Bootstrap Modal</h5>
    <button type="button" class="btn btn-neon" data-bs-toggle="modal" data-bs-target="#demoModal">
      <i class="bi bi-window me-1"></i>Launch Modal Demo
    </button>
    <p class="mt-3 text-secondary small">Modals are dialogs that appear on top of content.</p>
  `,
    offcanvas: `
  <h5 class="mb-3">Bootstrap Offcanvas</h5>
  <button class="btn btn-neon" type="button"
          data-bs-toggle="offcanvas"
          data-bs-target="#demoOffcanvas"
          aria-controls="demoOffcanvas">
    <i class="bi bi-list me-1"></i> Open Menu
  </button>
  <p class="mt-3 text-secondary small">
    Used for menus.
  </p>
`
};

// Rendering , animating  and setting  active toolbar button (Offcanvas)
function showComponent(type, el) {
    const area = document.getElementById('demo-area');
    area.style.opacity = '0';
    area.style.transform = 'translateY(6px)';

    setTimeout(() => {
        area.innerHTML = componentTemplates[type];
        area.style.opacity = '1';
        area.style.transform = 'translateY(0)';

        if (type === 'offcanvas' && !document.getElementById('demoOffcanvas')) {
            document.body.insertAdjacentHTML('beforeend', `
        <div class="offcanvas offcanvas-start text-bg-dark"
             tabindex="-1"
             id="demoOffcanvas"
             aria-labelledby="demoOffcanvasLabel">
          <div class="offcanvas-header">
            <h5 class="offcanvas-title" id="demoOffcanvasLabel">Menu</h5>
            <button type="button" class="btn-close btn-close-white" data-bs-dismiss="offcanvas"></button>
          </div>
          <div class="offcanvas-body">
            <p>This is a offcanvas, You can add Your navigation Buttons here.</p>
            <button class="btn btn-ghost" data-bs-dismiss="offcanvas">Close</button>
          </div>
        </div>
      `);
        }
    }, 150);

    document.querySelectorAll('[data-demo]').forEach(b => b.classList.remove('active'));
    if (el) el.classList.add('active');
}