async function enviarMensaje() {
  const input = document.getElementById('userInput');
  const texto = input.value.trim();
  if (!texto) return;

  agregarMensaje(texto, 'user');
  input.value = '';

  try {
    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: texto })
    });

    const data = await res.json();
    agregarMensaje(data.reply || 'Sin respuesta', 'bot');
  } catch (e) {
    agregarMensaje('Hubo un error al conectar.', 'bot');
  }
}

function agregarMensaje(texto, tipo) {
  const contenedor = document.getElementById('messages');
  const div = document.createElement('div');
  div.className = `message ${tipo}`;
  div.textContent = texto;
  contenedor.appendChild(div);
  contenedor.scrollTop = contenedor.scrollHeight;
}
    