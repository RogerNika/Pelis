// IndexedDB para guardar películas offline
let db;
const request = window.indexedDB.open("PeliculasDB", 1);

request.onupgradeneeded = function(e) {
  db = e.target.result;
  db.createObjectStore("peliculas", { autoIncrement: true });
};
request.onsuccess = function(e) {
  db = e.target.result;
  loadMovies();
};
request.onerror = function() { alert("Error en BD local"); };

function addMovie() {
  const titleInput = document.getElementById('movieTitle');
  const yearInput = document.getElementById('movieYear');
  const titulo = titleInput.value.trim();
  const year = yearInput.value.trim();
  if (!titulo || !year) return;
  const tx = db.transaction("peliculas", "readwrite");
  const store = tx.objectStore("peliculas");
  store.add({ titulo, year, fecha: new Date().toLocaleString() });
  tx.oncomplete = () => {
    titleInput.value = "";
    yearInput.value = "";
    loadMovies();
  }
}

function loadMovies() {
  const tx = db.transaction("peliculas", "readonly");
  const store = tx.objectStore("peliculas");
  const req = store.openCursor();
  const tabla = document.getElementById('movieTable');
  tabla.innerHTML = '';
  req.onsuccess = function(e) {
    const cursor = e.target.result;
    if (cursor) {
      const row = document.createElement('tr');
      row.innerHTML = `<td>${cursor.value.titulo}</td><td>${cursor.value.year}</td><td>${cursor.value.fecha}</td>`;
      tabla.appendChild(row);
      cursor.continue();
    }
  };
}
