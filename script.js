const typingArea = document.querySelector(".typing-area");
const placeholderText = "Type something here...";

typingArea.addEventListener("focus", () => {
  if (typingArea.textContent.trim() === placeholderText) {
    typingArea.textContent = "";
  }
});

typingArea.addEventListener("blur", () => {
  if (typingArea.textContent.trim() === "") {
    typingArea.textContent = placeholderText;
  }
});
