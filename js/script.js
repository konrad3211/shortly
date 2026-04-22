const form = document.getElementById("link-form");
const input = document.getElementById("link-input");
const errMsg = document.getElementById("msg");
const mobileMenu = document.getElementById("mobile-menu");
const hamburger = document.getElementById("hamburger");

hamburger.addEventListener("click", menu);

function menu() {
  hamburger.classList.toggle("open");
  mobileMenu.classList.toggle("flex");
  mobileMenu.classList.toggle("hidden");
}

form.addEventListener("submit", formSubmit);

function validURL(str) {
  try {
    const url = new URL(str);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

function formSubmit(e) {
  e.preventDefault();
  if (input.value === "") {
    errMsg.innerHTML = "Please eneter something";
    input.classList.add("border-red");
  } else if (!validURL(input.value)) {
    errMsg.innerHTML = "Please eneter valid link";
    input.classList.add("border-red");
  } else {
    errMsg.innerHTML = "";
    input.classList.remove("border-red");
    Toastify({
      text: "Success",
      position: "center",
      duration: 3000,
      style: {
        background: "#3A3054",
      },
    }).showToast();
  }
}
