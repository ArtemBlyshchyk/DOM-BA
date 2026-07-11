// ****************1. Створити сторінку, що показує нумерований список пісень:
var playList = [
  {
    author: "LED ZEPPELIN",
    song: "STAIRWAY TO HEAVEN",
  },
  {
    author: "QUEEN",
    song: "BOHEMIAN RHAPSODY",
  },
  {
    author: "LYNYRD SKYNYRD",
    song: "FREE BIRD",
  },
  {
    author: "DEEP PURPLE",
    song: "SMOKE ON THE WATER",
  },
  {
    author: "JIMI HENDRIX",
    song: "ALL ALONG THE WATCHTOWER",
  },
  {
    author: "AC/DC",
    song: "BACK IN BLACK",
  },
  {
    author: "QUEEN",
    song: "WE WILL ROCK YOU",
  },
  {
    author: "METALLICA",
    song: "ENTER SANDMAN",
  },
];

let list = document.getElementById("playList");
// console.log(list);

playList.forEach((item) => {
  const li = document.createElement("li");

  li.textContent = `${item.author} - ${item.song}`;

  list.appendChild(li);
});

// // SECOND VARIANT
// for (item of playList) {
//   const li = document.createElement("li");
//   li.textContent = `${item.author} - ${item.song}`;

//   list.appendChild(li);
// }

// *************2. Створити HTML-сторінку з кнопкою "Відкрити" і модальним вікном. На модальном вікні повинен бути текст і кнопка "Закрити". Спочатку модальне вікно не відображається. При кліку на кнопку "Відкрити" з'являється модальне вікно, на кнопку "Закрити" — зникає.

const openBtn = document.getElementById("openBtn");
const modal = document.getElementById("modal");
const closeBtn = document.getElementById("closeBtn");

// console.log(openBtn);
// console.log(modal);
// console.log(closeBtn);

openBtn.addEventListener("click", () => {
  modal.style.display = "flex";
});

closeBtn.addEventListener("click", () => {
  modal.style.display = "none";
});

// ******************3. Створити HTML-сторінку зі світлофором і кнопкою, яка перемикає світлофор на наступний колір.

const red = document.getElementById("red");
const yellow = document.getElementById("yellow");
const green = document.getElementById("green");

const btn = document.getElementById("changeBtn");

let currentColor = 0;

btn.addEventListener("click", () => {
  red.classList.remove("active-red");
  yellow.classList.remove("active-yellow");
  green.classList.remove("active-green");

  if (currentColor === 0) {
    red.classList.add("active-red");
  } else if (currentColor === 1) {
    yellow.classList.add("active-yellow");
  } else if (currentColor === 2) {
    green.classList.add("active-green");
  }

  currentColor = (currentColor + 1) % 3;

  /*
currentColor = 0 => (0 + 1) % 3 => 1
currentColor = 1 => (1 + 1) % 3 => 2
currentColor = 2 => (2 + 1) % 3 => 0
currentColor = 0 => (0 + 1) % 3 => 1
*/
});

// ================SECOND VARIANT=========
// const lights = document.querySelectorAll(".light");
// const btn = document.getElementById("changeBtn");

// const activeClasses = ["active-red", "active-yellow", "active-green"];

// let currentColor = 0;

// btn.addEventListener("click", () => {
//   lights.forEach((light, index) => {
//     light.classList.remove(activeClasses[index]);
//   });

//   lights[currentColor].classList.add(activeClasses[currentColor]);

//   currentColor = (currentColor + 1) % lights.length;
// });
