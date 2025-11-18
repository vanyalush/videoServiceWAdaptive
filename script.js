const modal = document.getElementById("my-modal");
const btn = document.getElementById("open-modal-button");
const authForm = document.querySelector('.auth-form');

btn.onclick = function() {
    modal.style.display = "flex";
}

window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = "none";
    }
}

authForm.onsubmit = function(e) {
    e.preventDefault();
    const login = document.getElementById('login').value;
    const password = document.getElementById('password').value;
    modal.style.display = "none";
}
window.addEventListener('scroll', () => {
    const scrollBottom = window.innerHeight + window.scrollY;
    const bodyHeight = document.body.offsetHeight;

    if (scrollBottom >= bodyHeight - 100) {
        document.querySelectorAll('.hidden').forEach(el => {
            el.classList.remove('hidden');
        });
    }
});