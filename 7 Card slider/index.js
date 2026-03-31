const testmonial = [{
    name: "MS. Landa",
    text: "Just wanted to say how much I love the user interface! It's so easy to navigate, and it's made my life a lot simpler. 💻❤️ Thanks for creating such a great product!",
    photourl: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8dXNlcnxlbnwwfHwwfHx8MA%3D%3D"
},
{
    name: "Mr. John",
    text: "I can't express how much I appreciate the user interface! It's incredibly intuitive and has made my daily tasks so much easier. 💻👍 Kudos to the team for designing such a fantastic product!",
    photourl: "https://images.unsplash.com/photo-1726722886957-2ed42b15aaa3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fHVzZXJ8ZW58MHwyfDB8fHww",
},
{
    name: "Ms. Sarah",
    text: "I just wanted to take a moment to express my love for the user interface! It's so user-friendly and has made my life so much easier. 💻😊 Huge thanks to the team for creating such an amazing product!",
    photourl: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dXNlcnxlbnwwfHwwfHx8MA%3D%3D",
},
];

let idx = 0;

const container = document.querySelector('.container');
const img = container.querySelector('img');
const text = container.querySelector('.text');
const username = container.querySelector('.username');
 
function updateTestmonial() {
    const { name, text, photourl } = testmonial[idx];
    img.src = photourl;
    text.innerText = text;
    username.innerText = name;
    idx++;
    if (idx === testmonial.length) {
        idx = 0;
    }
    setTimeout(() => {
    updateTestmonial();
}, 10000);

}
updateTestmonial();


