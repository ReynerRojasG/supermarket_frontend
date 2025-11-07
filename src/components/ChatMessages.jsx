export default function ChatMessages({ messages }) {
  if (messages.length === 0) {
    return (
<div className="chat-messages empty">
      <div className="empty-message">
        <p>Bienvenido a <strong>VMarket.ia</strong>!</p>
        <p>Tu asistente inteligente está listo para ayudarte a encontrar los mejores productos.</p>
        <p>Escribí lo que buscás y comenzamos.</p>
      </div>
    </div>
    );
  }

  return (
    <div className="chat-messages">
      {messages.map((msg, index) => (
        <div key={index} className={`chat-msg ${msg.sender}`}>
          <p>{msg.texto}</p>

          {msg.productos && (
            <ul className="chat-productos">
              {msg.productos.map((prod, i) => (
                <li key={i}>
                  {prod.nombre} - ₡{prod.precio}
                </li>
              ))}
            </ul>
          )}

          <span className="chat-hora">{msg.hora}</span>
        </div>
      ))}
    </div>
  );
}


