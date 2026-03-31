const btn = document.querySelector('.btn');
btn.addEventListener('mouseover', (e) => {
    const x = e.pageX - btn.offsetLeft;
    const y = e.pageY -  btn.offsetTop;

    btn.style.setProperty('--xpos', x + 'px');
    btn.style.setProperty('--ypos', y + 'px');
});