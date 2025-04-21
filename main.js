
  document.addEventListener("DOMContentLoaded", () => {
    const modal = document.getElementById("loginModal");
    const btn = document.getElementById("loginBtn");
    const close = document.querySelector(".modal .close");

    btn.onclick = () => {
      modal.style.display = "block";
    };

    close.onclick = () => {
      modal.style.display = "none";
    };

    window.onclick = (event) => {
      if (event.target === modal) {
        modal.style.display = "none";
      }
    };
  })
