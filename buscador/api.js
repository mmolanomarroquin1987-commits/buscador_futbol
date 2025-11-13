const formulario = document.querySelector("#formulario");
const buscar = document.querySelector("#buscar");
const resultado = document.querySelector("#resultado");

formulario.addEventListener("submit", function(e) {
  e.preventDefault(); // Evita recargar la página

  const texto = buscar.value.trim();

  if (texto === "") {
    resultado.innerHTML = "<p>Por favor, escribe un nombre de equipo.</p>";
    return;
  }

  resultado.innerHTML = "<p>Buscando...</p>";

  // 🔹 URL corregida: usar backticks y comillas correctas
  fetch(`https://www.thesportsdb.com/api/v1/json/3/searchteams.php?t=${encodeURIComponent(texto)}`)
    .then(res => {
      if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);
      return res.json();
    })
    .then(data => {
      if (!data.teams) {
        resultado.innerHTML = `<p>No se encontró ningún equipo llamado "${texto}".</p>`;
        return;
      }

      // Mostrar todos los equipos encontrados
      resultado.innerHTML = data.teams.map(equipo => `
        <div class="team-card">
          <h2>${equipo.strTeam}</h2>
          <img src="${equipo.strBadge}" alt="Escudo de ${equipo.strTeam}">
          <p><strong>País:</strong> ${equipo.strCountry}</p>
          <p><strong>Estadio:</strong> ${equipo.strStadium}</p>
        </div>
      `).join("");
    })
    .catch(error => {
      console.error(error);
      resultado.innerHTML = "<p>Ocurrió un error al obtener los datos.</p>";
    });
});

