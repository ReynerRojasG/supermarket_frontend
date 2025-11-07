import React, { useState } from 'react';
import {
  FaArrowRight,
  FaArrowLeft,
  FaTimesCircle,
  FaMinus,
  FaPlus,
  FaShoppingCart
} from 'react-icons/fa';
import '../Sidebar.css';
import OrderModal from './OrderModal';

export default function Sidebar({
  items,
  total,
  onOrder,
  expanded,
  setExpanded,
  onRemove,
  onDecrease,
  onIncrease
}) {
  const [showModal, setShowModal] = useState(false);
  const [orderData, setOrderData] = useState({
    deliveryPlace: '',
    receiverName: ''
  });

  const lugares = [
    'PASO CANOAS',
    'CIUDAD NEILY',
    'RIO CLARO',
    'GOLFITO',
    'LA CUESTA',
    'LAUREL',
    'NARANJO'
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    const now = new Date();
    const fecha = now.toISOString().slice(0, 19).replace('T', ' ');

    for (const item of items) {
      const orderCode = `ORD${Math.floor(Math.random() * 10000)}`;
      const payload = {
        date: fecha,
        code: item.codigo,
        name: item.nombre,
        quantity: item.cantidad,
        deliveryPlace: orderData.deliveryPlace,
        receiverName: orderData.receiverName,
        status: 'Pendiente',
        orderCode
      };

      try {
        // 1. Registrar orden en orders.csv
        const res = await fetch('http://localhost:8080/orders/create', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        const result = await res.json();
        console.log('Orden registrada:', result);

        // 2. Descontar stock
        const updateRes = await fetch(`http://localhost:8080/update?code=${item.codigo}&quantity=${item.cantidad}`);
        const updateResult = await updateRes.json();
        console.log('Stock actualizado:', updateResult);
      } catch (err) {
        console.error('Error procesando pedido:', err);
      }
    }

    setShowModal(false);
  };

  return (
    <>
      <aside className={`sidebar ${expanded ? 'expanded' : ''}`} style={{
        position: 'fixed',
        width: expanded ? '450px' : '250px',
        transition: 'width 0.3s ease',
        height: '100vh',
        backgroundColor: '#111',
        color: '#fff',
        overflowY: 'auto',
        padding: '1rem'
      }}>
        <div className="sidebar-header">
          <h2>Tu lista</h2>
          <button onClick={() => setExpanded(!expanded)} className="toggle-btn">
            {expanded ? <FaArrowLeft /> : <FaArrowRight />}
          </button>
        </div>

        <ul className="item-list">
          {items.map((item, index) => (
            <li key={index} className="item">
              <div className="item-left">
                <button className="icon-btn" onClick={() => onRemove(index)}>
                  <FaTimesCircle />
                </button>
                <span className="item-name">{item.nombre}</span>
              </div>

              {expanded && (
                <div className="item-controls">
                  <button className="icon-btn" onClick={() => onDecrease(index)}>
                    <FaMinus />
                  </button>
                  <span className="item-qty">{item.cantidad}</span>
                  <button className="icon-btn" onClick={() => onIncrease(index)}>
                    <FaPlus />
                  </button>
                </div>
              )}

              {expanded && (
                <div className="item-price">
                  ₡{(item.precio * item.cantidad).toFixed(2)}
                </div>
              )}
            </li>
          ))}
        </ul>

        <div className="sidebar-footer">
          <div className="total">
            <span>Total</span>
            <strong>: ₡ {total}</strong>
          </div>
          <button className="order-btn" onClick={() => setShowModal(true)} disabled={items.length === 0}>
            <FaShoppingCart style={{ marginRight: '0.5rem' }} />
            Ordenar
          </button>
        </div>
      </aside>

      <OrderModal
        visible={showModal}
        onClose={() => setShowModal(false)}
        onSubmit={handleSubmit}
        orderData={orderData}
        setOrderData={setOrderData}
        lugares={lugares}
      />
    </>
  );
}
