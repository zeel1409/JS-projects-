const body = document.querySelector("body");

body.addEventListener("mousemove", (event) => {
    const xpos = event.clientX;
    const ypos = event.clientY;
    const span = document.createElement("span");
    body.appendChild(span);
    span.style.left = xpos + "px";
    span.style.top = ypos + "px";
    setTimeout(() => {
        span.remove();
    }, 3000);
    const size = Math.random() * 100;
    span.style.width = size + "px";
    span.style.height = size + "px";

});