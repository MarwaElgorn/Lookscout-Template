let title = document.getElementById("title");
if (window.innerWidth >= 768) {
  title.textContent = (title.textContent + " ").repeat(3).trim();
}

