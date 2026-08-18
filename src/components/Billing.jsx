import React, { useState } from 'react';
import { useShop } from '../store/ShopContext';
import { ShoppingCart, Trash2, CheckCircle } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';

const Billing = () => {
  const { inventory, processSale } = useShop();
  
  const [cart, setCart] = useState([]);
  const [selectedItemId, setSelectedItemId] = useState('');
  const [saleType, setSaleType] = useState('retail'); // 'retail' or 'wholesale'
  const [quantity, setQuantity] = useState(1);

  const selectedItem = inventory.find(i => i.id === selectedItemId);
  const currentPrice = selectedItem 
    ? (saleType === 'retail' ? selectedItem.retailPrice : selectedItem.wholesalePrice) 
    : 0;

  const handleAddToCart = (e) => {
    e.preventDefault();
    const parsedQty = parseFloat(quantity);
    if (!selectedItem || parsedQty <= 0 || isNaN(parsedQty)) return;

    if (parsedQty > selectedItem.stock) {
      alert(`Only ${selectedItem.stock} kg available in stock!`);
      return;
    }

    const cartItem = {
      cartId: uuidv4(),
      id: selectedItem.id,
      name: selectedItem.name,
      type: saleType,
      price: currentPrice,
      quantity: parsedQty
    };

    setCart([...cart, cartItem]);
    
    // Reset form
    setSelectedItemId('');
    setQuantity(1);
    setSaleType('retail');
  };

  const removeFromCart = (cartId) => {
    setCart(cart.filter(item => item.cartId !== cartId));
  };

  const calculateTotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const handleCheckout = () => {
    if (cart.length === 0) return;
    
    processSale(cart);
    setCart([]);
  };

  return (
    <div className="grid grid-cols-2 gap-8">
      {/* Add to Cart Section */}
      <div className="card glass">
        <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
          <ShoppingCart /> New Sale
        </h2>

        <form onSubmit={handleAddToCart}>
          <div className="input-group">
            <label>Select Item</label>
            <select 
              className="select" 
              value={selectedItemId}
              onChange={(e) => setSelectedItemId(e.target.value)}
              required
            >
              <option value="">-- Choose an item --</option>
              {inventory.map(item => (
                <option key={item.id} value={item.id} disabled={item.stock <= 0}>
                  {item.name} ({item.stock} kg in stock)
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="input-group">
              <label>Sale Type</label>
              <select 
                className="select"
                value={saleType}
                onChange={(e) => setSaleType(e.target.value)}
              >
                <option value="retail">Retail</option>
                <option value="wholesale">Wholesale</option>
              </select>
            </div>

            <div className="input-group">
              <label>Quantity (kg)</label>
              <input 
                type="number" 
                step="0.01"
                min="0.01" 
                className="input"
                placeholder="e.g. 1.5 for 1kg 500g"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                required
              />
            </div>
          </div>

          {selectedItem && (
            <div className="mt-4 p-4 rounded-md" style={{ backgroundColor: 'var(--background)' }}>
              <p className="text-muted text-sm">Unit Price: <span className="text-main font-bold">₹{currentPrice.toFixed(2)}/kg</span></p>
              <p className="text-muted text-sm">Line Total: <span className="text-main font-bold">₹{(currentPrice * quantity).toFixed(2)}</span></p>
            </div>
          )}

          <button type="submit" className="btn btn-secondary w-full mt-6" disabled={!selectedItemId}>
            Add to Bill
          </button>
        </form>
      </div>

      {/* Cart & Checkout Section */}
      <div className="card glass">
        <h2 className="text-xl font-bold mb-6">Current Bill</h2>

        {cart.length === 0 ? (
          <p className="text-muted text-center py-8">Bill is empty. Add items to start.</p>
        ) : (
          <>
            <div className="flex flex-col gap-4 mb-8 max-h-[300px] overflow-y-auto">
              {cart.map(item => (
                <div key={item.cartId} className="flex justify-between items-center p-3 rounded-md border" style={{ borderColor: 'var(--border)' }}>
                  <div>
                    <p className="font-bold">{item.name}</p>
                    <p className="text-xs text-muted">
                      {item.quantity} kg x ₹{item.price.toFixed(2)} ({item.type})
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <p className="font-bold">₹{(item.price * item.quantity).toFixed(2)}</p>
                    <button 
                      onClick={() => removeFromCart(item.cartId)}
                      style={{ background: 'none', border: 'none', color: 'var(--danger)', cursor: 'pointer' }}
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t pt-4" style={{ borderColor: 'var(--border)' }}>
              <div className="flex justify-between items-center mb-6">
                <span className="text-xl text-muted">Total Amount</span>
                <span className="text-3xl font-bold text-main">₹{calculateTotal().toFixed(2)}</span>
              </div>

              <button className="btn btn-primary w-full" onClick={handleCheckout}>
                <CheckCircle size={20} /> Finalize Checkout
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Billing;
