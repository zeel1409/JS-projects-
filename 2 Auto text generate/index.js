const containerEl = document.querySelector(".container");

const careers = ["youtuber", "Web developer", "Web designer", "freelancer", "blogger"];

let careerIndex = 0;
let characterIndex = 0;


function updateCareer() {
    containerEl.innerHTML =
        `<h1>I am a ${careers[careerIndex].slice(0, characterIndex)}<span class="cursor"></span></h1>`;

    if (characterIndex === careers[careerIndex].length) {
        careerIndex++;
        characterIndex = 0;
    }

    if (careerIndex === careers.length) {
        careerIndex = 0;
    } else {
        characterIndex++;
    }

    setTimeout(updateCareer, 200);
}

updateCareer();













// const containerEl = document.getElementById("container");
// const careers = ["Developer", "Designer", "Freelancer", "Creator", "Full Stack Developer"];

// let careerIndex = 0;
// let charIndex = 0;
// let isDeleting = false;
// let typingSpeed = 120;
// let pauseTime = 1000;

// function typeEffect() {
//     const currentCareer = careers[careerIndex];

//     // Typing or deleting
//     if (!isDeleting) {
//         containerEl.innerHTML = `I am a ${currentCareer.slice(0, charIndex)}<span class="cursor"></span>`;
//         charIndex++;

//         // Word finished typing
//         if (charIndex === currentCareer.length + 1) {
//             isDeleting = true;
//             setTimeout(typeEffect, pauseTime);
//             return;
//         }
//     } else {
//         containerEl.innerHTML = `I am a ${currentCareer.slice(0, charIndex)}<span class="cursor"></span>`;
//         charIndex--;

//         // Word finished deleting
//         if (charIndex === 0) {
//             isDeleting = false;
//             careerIndex++;

//             if (careerIndex === careers.length) {
//                 careerIndex = 0;
//             }
//         }
//     }

//     setTimeout(typeEffect, isDeleting ? 70 : typingSpeed);
// }

// typeEffect();
