// ---------- app.js ----------
// Configure your donation link here later. Leave empty for now.
const DONATION_URL = ''; // e.g., 'https://buy.stripe.com/abcd1234' or Givebutter/Donorbox/PayPal link
const THANK_YOU_URL = './thank-you.html'; // optional redirect after success (used by hosted checkout settings)

// Utility: format amount to cents
function dollarsToCents(v){
  const n = Number(String(v).replace(/[^0-9.]/g,''));
  if (!isFinite(n)) return 0;
  return Math.round(n * 100);
}

function showToast(msg){
  const t = document.getElementById('toast');
  const tt = document.getElementById('toast-text');
  if(!t || !tt) return;
  tt.textContent = msg;
  t.hidden = false;
  setTimeout(()=>{ t.hidden = true; }, 2600);
}

function init(){
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  const chips = Array.from(document.querySelectorAll('.chip'));
  const custom = document.getElementById('customAmount');
  const form = document.getElementById('donate-form');
  const btn = document.getElementById('donateBtn');

  let selectedCents = 0;

  function setSelected(amountDollars){
    selectedCents = dollarsToCents(amountDollars);
    chips.forEach(c=>c.classList.toggle('active', c.dataset.amount == Number(amountDollars)));
    if(custom){ custom.value = amountDollars ? Number(amountDollars).toFixed(2) : custom.value }
  }

  chips.forEach(chip=>{
    chip.addEventListener('click', ()=>{
      setSelected(chip.dataset.amount);
    });
  });

  if(custom){
    custom.addEventListener('input', ()=>{
      chips.forEach(c=>c.classList.remove('active'));
    });
  }

  form?.addEventListener('submit', (e)=>{
    e.preventDefault();
    const entered = custom?.value?.trim() || '';
    const cents = Math.max(selectedCents, dollarsToCents(entered));
    if (cents < 100){
      showToast('Please enter at least $1.00');
      return;
    }

    // Build target URL: If you later use Stripe Payment Links, you can just redirect to DONATION_URL.
    // For Givebutter/Donorbox/PayPal you can often append amount via querystring; consult provider docs.
    if(!DONATION_URL){
      showToast('Donation link not connected yet.');
      return;
    }

    // Simple redirect to hosted checkout
    window.location.href = DONATION_URL;
  });
}

document.addEventListener('DOMContentLoaded', init);
