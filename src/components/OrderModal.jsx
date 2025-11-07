import React from 'react';
import '../OrderModal.css'; // reutiliza estilos existentes

export default function OrderModal({ visible, onClose, onSubmit, orderData, setOrderData, lugares }) {
  if (!visible) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>Detalles del pedido</h2>
        <form onSubmit={onSubmit}>
          <label>Lugar de entrega</label>
          <select
            value={orderData.deliveryPlace}
            onChange={e => setOrderData({ ...orderData, deliveryPlace: e.target.value })}
            required
          >
            <option value="">Seleccionar...</option>
            {lugares.map((lugar, i) => (
              <option key={i} value={lugar}>{lugar}</option>
            ))}
          </select>

          <label>Nombre del receptor</label>
          <input
            type="text"
            value={orderData.receiverName}
            onChange={e => setOrderData({ ...orderData, receiverName: e.target.value })}
            required
          />

          <button type="submit">Confirmar pedido</button>
          <button type="button" onClick={onClose} className="cancel-btn">Cancelar</button>
        </form>
      </div>
    </div>
  );
}
