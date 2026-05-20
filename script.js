const modal = document.getElementById('signupModal');
const btn = document.getElementById('openModal');
const close = document.getElementById('closeModal');

btn.onclick = () => modal.style.display = 'block';
close.onclick = () => modal.style.display = 'none';
window.onclick = (event) => { if(event.target == modal) modal.style.display = 'none'; }

const form = document.getElementById('signupForm');
form.onsubmit = (e) => {
  e.preventDefault();
  alert(`Thank you for signing up, ${form.name.value}!`);
  form.reset();
  modal.style.display = 'none';
}