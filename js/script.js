async function loadCats() {
  const res = await fetch("https://api.thecatapi.com/v1/breeds?limit=10");
  const cats = await res.json();

  const list = document.getElementById("cats");

  for (const cat of cats) {
    const li = document.createElement("li");
    li.textContent = `${cat.name} (${cat.origin})`;

    if (cat.reference_image_id) {
      const imgRes = await fetch(`https://api.thecatapi.com/v1/images/${cat.reference_image_id}`);
      const imgData = await imgRes.json();

      const img = document.createElement("img");
      img.src = imgData.url;
      img.width = 150;
      li.appendChild(img);
    }

    list.appendChild(li);
  }
}

loadCats();