const imgcon = document.querySelector('.img-cont');
const btn = document.querySelector('.btn');


btn.addEventListener('click', () => {
    imagenum = 10;
     newimg();
});

function newimg() {
    for (let i = 0; i < imagenum; i++) {
        const randomNum = Math.floor(Math.random() * 2000);
        const img = document.createElement('img');
        img.src = `https://picsum.photos/300?random=${randomNum}`;
        imgcon.appendChild(img);
    }
}
