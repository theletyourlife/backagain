// Para index.html
if (document.getElementById('lista-musicas')) {
    fetch('http://localhost:3000/musicas')
      .then(res => res.json())
      .then(data => {
        const lista = document.getElementById('lista-musicas');
        data.forEach(musica => {
          const li = document.createElement('li');
          li.textContent = `${musica.titulo} - ${musica.artista} (${musica.ano})`;
          lista.appendChild(li);
        });
      });
  }
  
  // Para form.html
  if (document.getElementById('form-musica')) {
    document.getElementById('form-musica').addEventListener('submit', e => {
      e.preventDefault();
      const formData = new FormData(e.target);
      const musica = Object.fromEntries(formData);
  
      fetch('http://localhost:3000/musicas', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(musica)
      })
      .then(res => res.json())
      .then(data => alert(data.message));
    });
  }
  