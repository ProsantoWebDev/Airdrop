const elements = document.querySelectorAll(".hCL");
const urls = [];

elements.forEach((el) => {
  const img = el.querySelector("img");
  if (img === true) {
    // Get the first URL from srcset (before any resolution info)
    const url = img.src;
    urls.push(url);
  }
});

console.log("✅ Found image URLs:", urls);
console.log(`Total: ${urls.length} images`);
