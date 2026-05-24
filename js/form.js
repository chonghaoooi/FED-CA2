//File name: form.js
//Ooi Chong Hao DIT/FT/1A/04 P2523330
const form = document.getElementById('neonForm');
const nameI = document.getElementById('name');
const emailI = document.getElementById('email');
const topicI = document.getElementById('topic');
const ratingRadios = [...document.querySelectorAll('input[name="rating"]')];
const ratingIcons = [...document.querySelectorAll('#stars .star')]; //to turn radio in stars
const ratingError = document.getElementById('ratingError');
const pledgeI = document.getElementById('pledge');
const pledgeOut = document.getElementById('pledgeOut');
const msgI = document.getElementById('message');
const msgCounter = document.getElementById('msgCounter');
const consentI = document.getElementById('consent');
const websiteHP = document.getElementById('website');
const chips = [...document.querySelectorAll('#tagChips .chip')];
const resetBtn = document.getElementById('resetForm');



// Footer year

document.getElementById('year').textContent = new Date().getFullYear();//Changes the year according to the user's time
//form part 1) to 6)
//1)Message: live Character counter
const updateMsg = () => {
  msgCounter.textContent = `${msgI.value.length} / ${msgI.maxLength}`;
};
msgI.addEventListener('input', updateMsg);
updateMsg();

//2) Pledge: live output
const updatePledge = () => {
  pledgeOut.textContent = `$${pledgeI.value}`;
};
pledgeI.addEventListener('input', updatePledge);
updatePledge();

//3) Tags: chip toggles
const selectedTags = new Set();
chips.forEach(chip => {
  chip.addEventListener('click', () => {
    chip.classList.toggle('active');
    const tag = chip.dataset.tag;
    if (chip.classList.contains('active')) selectedTags.add(tag);
    else selectedTags.delete(tag);
  });
});

//4) Stars rating 
function setRating(val) {
  ratingRadios.forEach(r => r.checked = (Number(r.value) === val));
  ratingIcons.forEach((ic, i) => {
    if (i < val) {
      ic.classList.add('active');
      ic.classList.replace('bi-star', 'bi-star-fill');
    } else {
      ic.classList.remove('active');
      ic.classList.replace('bi-star-fill', 'bi-star');
    }
    ic.setAttribute('aria-checked', i + 1 === val ? 'true' : 'false');
  });
  validateRating();
}
function currentRating() {
  const r = ratingRadios.find(r => r.checked);
  return r ? Number(r.value) : 0;
}
function validateRating() {
  const ok = currentRating() > 0;
  ratingError.style.display = ok ? 'none' : 'block';
  return ok;
}


ratingIcons.forEach(ic => {
  ic.addEventListener('click', () => setRating(Number(ic.dataset.val)));
  ic.addEventListener('keydown', (e) => {
    const val = currentRating();
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { e.preventDefault(); setRating(Math.min(5, val + 1) || 1); }//makes arrow keys usable after clicking
    if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { e.preventDefault(); setRating(Math.max(1, val - 1) || 1); }
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setRating(Number(ic.dataset.val)); }
  });
});



// 5) Reset button
resetBtn.addEventListener('click', () => {
  setRating(0);
  selectedTags.clear();
  chips.forEach(c => c.classList.remove('active'));
  updateMsg();
  updatePledge();
});

// 6) Submit +success modal
//submit
form.addEventListener('submit', (e) => {
  e.preventDefault();
  form.classList.add('was-validated'); // Bootstrap state

  const valid = form.checkValidity() && validateRating() && !websiteHP.value;
  if (!valid) {
    return;
  }

  // Success UI 
  bootstrap.Modal.getOrCreateInstance(document.getElementById('submitModal')).show();
  form.reset();
  setRating(0);
  selectedTags.clear();
  chips.forEach(c => c.classList.remove('active'));
  updateMsg();
  updatePledge();
});


