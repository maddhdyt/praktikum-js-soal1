const btnNav = document.querySelector('.btn-nav');


btnNav.addEventListener('click', function (e) {
    e.preventDefault();
    alert('Selamat datang di TaskFlow!');
});

const heading = document.getElementById('hero-heading');


heading.innerText = 'TaskFlow – Solusi Tim Modern';

const cards = document.querySelectorAll('.feature-cards');


let total = 0;
for (let i = 0; i <= cards.length; i++) {
    total++;
}


console.log('Jumlah fitur: ' + total);


const reviewInput = document.getElementById('review-input')
const reviewBtn = document.getElementById('review-btn')
const reviewMsg = document.getElementById('review-msg')

reviewBtn.addEventListener('click', function () {
    const text = reviewInput.value.trim()

    if (text === '') {
        reviewMsg.innerText = 'Ulasan tidak boleh kosong.'
        reviewMsg.style.color = '#ef4444'
    } else if (text.length < 10) {
        reviewMsg.innerText = 'Ulasan terlalu singkat. Minimal 10 karakter.'
        reviewMsg.style.color = '#f97316'
    } else {
        reviewMsg.innerText = 'Ulasan berhasil dikirim! Terima kasih.'
        reviewMsg.style.color = '#22c55e'
        reviewInput.value = ''
    }
})

