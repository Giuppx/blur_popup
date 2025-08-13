const popup = document.getElementsByClassName('container-popup')[0];
const container = document.getElementsByClassName('container')[0];
const btnClikToJoin = document.getElementById('btn-container');
const closeBtn = document.getElementsByClassName('btn-close')[0];

btnClikToJoin.addEventListener('click', () => {
    popup.classList.add('active');
    container.classList.add('active');
})

closeBtn.addEventListener('click', () => {
    popup.classList.remove('active');
    container.classList.remove('active');
})

