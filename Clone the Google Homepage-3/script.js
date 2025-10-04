// Google Search Button Function
document.getElementById("searchBtn").addEventListener("click", function () {
  let query = document.getElementById("searchInput").value;
  if (query.trim() !== "") {
    window.open(`https://www.google.com/search?q=${encodeURIComponent(query)}`, "_blank");
  }
});

// I'm Feeling Lucky Button Function
document.getElementById("luckyBtn").addEventListener("click", function () {
  window.open("https://www.google.com/doodles", "_blank");
});
