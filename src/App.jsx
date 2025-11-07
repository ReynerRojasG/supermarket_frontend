import { useState } from 'react';
import './App.css';
import Sidebar from './components/Lista';
import ChatBox from './components/ChatBox';
import { fetchProductsByName, fetchProductsByCategory, updateProductStock} from './services/Serv_products';


function App() {
  const [messages, setMessages] = useState([]);
  const [sidebarExpanded, setSidebarExpanded] = useState(false);
  const [items, setItems] = useState([]);
  const total = items.reduce((acc, item) => acc + item.precio * item.cantidad, 0);

const handleRemoveItem = (index) => {
  setItems((prev) => prev.filter((_, i) => i !== index));
};

const handleDecreaseItem = (index) => {
  setItems((prev) =>
    prev.map((item, i) =>
      i === index
        ? { ...item, cantidad: Math.max(1, item.cantidad - 1) }
        : item
    )
  );
};

const handleIncreaseItem = (index) => {
  setItems((prev) =>
    prev.map((item, i) =>
      i === index
        ? { ...item, cantidad: item.cantidad + 1 }
        : item
    )
  );
};


const handleSendMessage = async (text) => {
  const currentTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  const userMessage = {
    sender: 'usuario',
    texto: text,
    hora: currentTime,
  };

  const systemMessage = {
    sender: 'sistema',
    texto: '',
    productos: [],
    hora: currentTime,
  };

  const isProductQuery = text.toLowerCase().includes('tienes');
  const isCategoryQuery = text.toLowerCase().includes('seccion de');
  const isAddToList = text.toLowerCase().includes('agrega');

  if (isProductQuery) {
    const query = text.replace(/tienes/i, '').trim();
    const products = await fetchProductsByName(query);

    if (products.length > 0) {
      systemMessage.texto = `¡Hola! 👋 Encontré algunos productos relacionados con "${query}":`;
      systemMessage.productos = products.map((p) => ({
        nombre: p.name,
        precio: `₡${p.price} - (Stock: ${p.stock})`,
        categoria: p.category,
        descripcion: p.description,
      }));
    } else {
      systemMessage.texto = `Lo siento, no encontré productos relacionados con "${query}".`;
    }

  } else if (isCategoryQuery) {
    const category = text.split('seccion de')[1]?.trim();
    const itemsByCategory = await fetchProductsByCategory(category);

    if (itemsByCategory.length > 0) {
      systemMessage.texto = `Esto es lo que hay en la sección "${category}":`;
      systemMessage.productos = itemsByCategory.map((item) => ({
        nombre: item.name,
        precio: `₡${item.price} - (Stock: ${item.stock})`,
      }));
    } else {
      systemMessage.texto = `Lo siento, no encontré productos en la sección "${category}".`;
    }

  } else if (isAddToList) {
    const match = text.match(/agrega\s+(\d+)\s+(.+?)\s+a mi lista/i);
    if (match) {
      const quantity = parseInt(match[1]);
      const productName = match[2].trim();

      const products = await fetchProductsByName(productName);
      if (products.length > 0) {
        const selected = products[0];

        if (quantity > selected.stock) {
          systemMessage.texto = `⚠️ Pediste ${quantity} "${selected.name}", pero solo hay ${selected.stock} disponibles en stock.`;
          setMessages((prev) => [...prev, userMessage, systemMessage]);
          return;
        }

        const newItem = {
          nombre: selected.name,
          cantidad: quantity,
          precio: selected.price,
          codigo: selected.code,
          stock: selected.stock,
        };

        setItems((prev) => {
          const exists = prev.find((item) => item.codigo === selected.code);
          if (exists) {
            return prev.map((item) =>
              item.codigo === selected.code
                ? { ...item, cantidad: item.cantidad + quantity }
                : item
            );
          } else {
            return [...prev, newItem];
          }
        });

        systemMessage.texto = `✅ Agregué ${quantity} "${selected.name}" a tu lista.`;
        systemMessage.productos = [
          {
            nombre: selected.name,
            precio: `₡${selected.price} x ${quantity} = ₡${(selected.price * quantity).toFixed(2)}`,
          },
        ];
      } else {
        systemMessage.texto = `Lo siento, no encontré ningún producto llamado "${productName}".`;
      }
    } else {
      systemMessage.texto = `No entendí el formato. Intenta con "Agrega 3 Manzanas a mi lista".`;
    }

  } else {
    systemMessage.texto = `No estoy seguro de lo que estás pidiendo. Prueba con "Tienes manzana", "seccion de Frutas" o "Agrega 1 Pizza a mi lista".`;
  }

  setMessages((prev) => [...prev, userMessage, systemMessage]);
};

  return (
    <div className="background">
      <div className="grid-overlay"></div>
      <div className="shadow-layer"></div>
      <div className="light" style={{ top: '5%', left: '10%', animationDelay: '0s' }}></div>
      <div className="light" style={{ top: '25%', left: '75%', animationDelay: '4s' }}></div>
      <div className="light" style={{ top: '55%', left: '20%', animationDelay: '8s' }}></div>
      <div className="light" style={{ top: '1%', left: '50%', animationDelay: '12s' }}></div>
      <div className="light" style={{ top: '85%', left: '40%', animationDelay: '16s' }}></div>
      <div className='app'>
            <Sidebar
              items={items}
              total={total}
              onOrder={() => alert('Orden enviada')}
              expanded={sidebarExpanded}
              setExpanded={setSidebarExpanded}
              onRemove={handleRemoveItem}
              onDecrease={handleDecreaseItem}
              onIncrease={handleIncreaseItem}
            />

          <div
            className="main-content"
            style={{
              marginLeft: sidebarExpanded ? '450px' : '250px',
              transition: 'margin-left 0.3s ease',
            }}
          >
            <ChatBox messages={messages} onSendMessage={handleSendMessage} />
          </div>
          </div>
    </div>
  );
}

export default App;

