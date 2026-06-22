


fetch("https://api.thecatapi.com/v1/breeds?limit=10")
  .then(response => response.json())
  .then(cats => {
    console.log(cats);

    const list = document.getElementById("cats");

    cats.forEach(cat => {
      const li = document.createElement("li");
      li.textContent = `${cat.name} (${cat.origin})`;
      list.appendChild(li);
    });
  });