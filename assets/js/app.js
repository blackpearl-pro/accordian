var cl = console.log;

const accoHeads = [...document.querySelectorAll('.heading')];

function onAccoClick(eve) {
    accoHeads.forEach(h => {
        h.classList.remove('active');
        const toggle = h.querySelector('.toggle');
        if (toggle) toggle.textContent = '+';
    });

    eve.currentTarget.classList.add('active');
    const currentToggle = eve.currentTarget.querySelector('.toggle');
    if (currentToggle) currentToggle.textContent = '-';
}

accoHeads.forEach(h => {
    h.addEventListener('click', onAccoClick);
});