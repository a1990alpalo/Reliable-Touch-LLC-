const url = 'https://a1990alpalo.github.io/Reliable-Touch-LLC-/business-card.html';
const button = document.querySelector('#share');
const status = document.querySelector('#status');
if (navigator.share || navigator.clipboard) {
  button.hidden = false;
  button.addEventListener('click', async () => {
    try {
      if (navigator.share) await navigator.share({title:'Reliable Touch LLC',text:'Cleaning, handyman and power washing services',url});
      else { await navigator.clipboard.writeText(url); status.textContent = 'Business card link copied.'; }
    } catch (error) { if (error.name !== 'AbortError') status.textContent = 'Unable to share. Copy the address from your browser.'; }
  });
}
