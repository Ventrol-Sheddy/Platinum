const promoCard = document.getElementById("promoCard");
const flipBtn = document.getElementById("flipBtn");
const portraitInput = document.getElementById("portraitInput");
const logoInput = document.getElementById("logoInput");
const portraitImg = document.getElementById("portraitImg");
const frontLogoImg = document.getElementById("frontLogoImg");
const backLogoImg = document.getElementById("backLogoImg");

function toggleFlip() {
  promoCard.classList.toggle("is-flipped");
}

promoCard.addEventListener("click", toggleFlip);
flipBtn.addEventListener("click", toggleFlip);

function bindImageUpload(inputElement, onLoadCallback) {
  inputElement.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      onLoadCallback(event.target.result);
    };
    reader.readAsDataURL(file);
  });
}

bindImageUpload(portraitInput, (dataUrl) => {
  portraitImg.src = dataUrl;
});

bindImageUpload(logoInput, (dataUrl) => {
  frontLogoImg.src = dataUrl;
  backLogoImg.src = dataUrl;
});