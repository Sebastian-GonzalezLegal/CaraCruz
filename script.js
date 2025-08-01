const coin = document.getElementById('coin');
const coinFace = document.getElementById('coin-face');
const flipButton = document.getElementById('flip-button');

function flipCoin() { 
    coin.classList.add('flip');
    const isHeads = Math.random() < 0.5;
    setTimeout(() => {
        coinFace.textContent = isHeads ? 'Cara' : 'Cruz';
        coin.classList.remove('flip');
    }, 500);
}

coin.addEventListener('click', flipCoin);
flipButton.addEventListener('click', flipCoin);