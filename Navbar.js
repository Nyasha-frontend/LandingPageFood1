document.addEventListener("DOMContentLoaded", () => {
    const pTag = document.getElementById("animated-text");
    const text = pTag.innerText; // original text
    const words = text.split(" "); // split into words
    pTag.innerText = ""; // clear text

    let i = 0;
    function showWord() {
      if (i < words.length) {
        pTag.innerHTML += (i > 0 ? " " : "") + words[i];
        i++;
        setTimeout(showWord, 300); // speed (400ms per word)
      }
    }

    showWord();
  });


window.addEventListener("load", () => {
  const img = document.querySelector("img"); // target your image
  img.classList.add("animate-rotate");

  // Remove the class after animation ends (so it won't repeat)
  img.addEventListener("animationend", () => {
    img.classList.remove("animate-rotate");
  });
});
window.addEventListener("load", () => {
  // Target your banner img specifically
  const bannerImg = document.querySelector(".banner img");
  if (bannerImg) {
    bannerImg.classList.add("animated-img");
  }
});


