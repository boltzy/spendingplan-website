// Illustrative equal-week spread. The final period absorbs the whole-pound remainder.
const topUpSlider = document.getElementById('example-slider');
if (topUpSlider) {
  const format = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP', maximumFractionDigits: 0 });
  const money = amount => format.format(amount);
  const byId = id => document.getElementById(id);
  const weeks = [1, 2, 3, 4].map(n => byId('example-week' + n));
  const phoneWidths = window.matchMedia('(max-width: 740px)');
  const breakdown = byId('example-breakdown');
  const syncBreakdown = () => { breakdown.open = !phoneWidths.matches; };
  syncBreakdown();
  phoneWidths.addEventListener('change', syncBreakdown);
  let announcement;
  function renderTopUp(announce = true) {
    const amount = topUpSlider.valueAsNumber;
    const reduction = Math.floor(amount / 3);
    const revised = [300 + amount, 300 - reduction, 300 - reduction, 300 - (amount - 2 * reduction)];
    const balance = revised[0] - 220;
    const future = revised.slice(1).reduce((a, b) => a + b, 0);
    topUpSlider.setAttribute('aria-valuetext', money(amount));
    byId('example-topup').textContent = money(amount);
    byId('example-balance').textContent = money(balance);
    byId('example-phone-now').textContent = money(balance);
    byId('example-phone-caption').textContent = amount ? 'After the bank transfer' : 'Now';
    [2, 3, 4].forEach(n => { byId('example-phone-week' + n).textContent = money(revised[n - 1]); });
    byId('example-balance-caption').textContent = amount ? 'Spendable balance after the transfer' : 'Current spendable balance';
    byId('example-status').textContent = (amount ? money(amount) + ' more now. ' : '') + money(future) + ' stays in Future Weeks. The £100 Buffer stays separate.';
    weeks.forEach((cell, index) => {
      cell.textContent = money(revised[index]);
      cell.classList.toggle('allocation-up', revised[index] > 300);
      cell.classList.toggle('allocation-down', revised[index] < 300);
    });
    window.clearTimeout(announcement);
    if (announce) {
      announcement = window.setTimeout(() => {
        byId('example-announcement').textContent = 'Spendable balance ' + money(balance) + '. Weeks 2, 3 and 4: ' + revised.slice(1).map(money).join(', ') + '. Buffer £100. Cycle total £1,300.';
      }, 200);
    }
  }
  const setTopUp = amount => { topUpSlider.value = amount; renderTopUp(); };
  topUpSlider.addEventListener('input', () => renderTopUp());
  byId('example-try-90').addEventListener('click', () => setTopUp(90));
  byId('example-reset').addEventListener('click', () => setTopUp(0));
  renderTopUp(false);
  byId('example-interactive').hidden = false;
  byId('example').classList.add('example-ready');
}

const wizardPages = Array.from(document.querySelectorAll('[data-wizard-page]'));
const wizardBack = document.getElementById('wizard-back');
const wizardNext = document.getElementById('wizard-next');
const wizardProgress = document.getElementById('wizard-progress');
const wizardDots = Array.from(document.querySelectorAll('.wizard-dots span'));
let wizardStep = 0;
function renderWizard() {
  wizardPages.forEach((page, index) => { page.hidden = index !== wizardStep; });
  wizardDots.forEach((dot, index) => dot.classList.toggle('current', index === wizardStep));
  wizardBack.disabled = wizardStep === 0;
  wizardNext.textContent = wizardStep === wizardPages.length - 1 ? 'Start again ↺' : 'Continue →';
  wizardProgress.textContent = `Step ${wizardStep + 1} of ${wizardPages.length}`;
}
wizardBack.addEventListener('click', () => { if (wizardStep > 0) { wizardStep--; renderWizard(); } });
wizardNext.addEventListener('click', () => { wizardStep = (wizardStep + 1) % wizardPages.length; renderWizard(); });
renderWizard();

// Native playback stays available if JavaScript is disabled.
const tourVideo = document.querySelector('.tour-player video');
const tourPlay = document.querySelector('.tour-play');
if (tourVideo && tourPlay) {
  tourPlay.hidden = false;
  tourPlay.addEventListener('click', () => {
    tourVideo.play().catch(() => { tourPlay.hidden = false; });
  });
  tourVideo.addEventListener('play', () => { tourPlay.hidden = true; });
  tourVideo.addEventListener('ended', () => { tourPlay.hidden = false; });
}
