document.addEventListener("DOMContentLoaded", function() {
  document.addEventListener("keydown", function(event) {
    if (event.key === "ArrowRight") {
      const nextPageButton = document.querySelector(".nav-page-next a");
      if (nextPageButton) {
        nextPageButton.click();
      }
    }

    if (event.key === "ArrowLeft") {
      const prevPageButton = document.querySelector(".nav-page-previous a");
      if (prevPageButton) {
        prevPageButton.click();
      }
    }
  });
});
