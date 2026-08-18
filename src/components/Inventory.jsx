import React, { useState } from 'react';
import { useShop } from '../store/ShopContext';
import { Trash2, Plus } from 'lucide-react';

const Inventory = () => {
  const { inventory, addItem, updateItem, deleteItem } = useShop();
  
  // State for the new empty row at the bottom
  const [newRow, setNewRow] = useState({
    name: '',
    retailPrice: '',
    wholesalePrice: '',
    stock: ''
  });

  const handleUpdate = (id, field, value) => {
    let parsedValue = value;
    if (field === 'retailPrice' || field === 'wholesalePrice' || field === 'stock') {
      parsedValue = parseFloat(value);
      if (isNaN(parsedValue)) return; // Ignore invalid inputs
    }
    updateItem(id, { [field]: parsedValue });
  };

  const handleAddNew = () => {
    if (!newRow.name) return;
    
    addItem({
      name: newRow.name,
      retailPrice: parseFloat(newRow.retailPrice) || 0,
      wholesalePrice: parseFloat(newRow.wholesalePrice) || 0,
      stock: parseFloat(newRow.stock) || 0
    });

    // Reset row
    setNewRow({ name: '', retailPrice: '', wholesalePrice: '', stock: '' });
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Inventory Grid</h2>
        <p className="text-muted text-sm">Click any cell to edit. All quantities are in kg.</p>
      </div>

      <div className="table-container glass" style={{ overflow: 'visible' }}>
        <table style={{ minWidth: '800px' }}>
          <thead>
            <tr>
              <th>Item Name</th>
              <th>Retail Price (₹/kg)</th>
              <th>Wholesale Price (₹/kg)</th>
              <th>Stock (kg)</th>
              <th style={{ width: '100px' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {inventory.map(item => (
              <tr key={item.id}>
                <td>
                  <input 
                    type="text" 
                    className="input" 
                    style={{ background: 'transparent', border: '1px solid transparent', padding: '0.5rem' }}
                    defaultValue={item.name}
                    onBlur={(e) => handleUpdate(item.id, 'name', e.target.value)}
                  />
                </td>
                <td>
                  <input 
                    type="number"
                    step="0.01" 
                    className="input" 
                    style={{ background: 'transparent', border: '1px solid transparent', padding: '0.5rem' }}
                    defaultValue={item.retailPrice}
                    onBlur={(e) => handleUpdate(item.id, 'retailPrice', e.target.value)}
                  />
                </td>
                <td>
                  <input 
                    type="number" 
                    step="0.01"
                    className="input" 
                    style={{ background: 'transparent', border: '1px solid transparent', padding: '0.5rem' }}
                    defaultValue={item.wholesalePrice}
                    onBlur={(e) => handleUpdate(item.id, 'wholesalePrice', e.target.value)}
                  />
                </td>
                <td>
                  <input 
                    type="number" 
                    step="0.01"
                    className="input" 
                    style={{ background: 'transparent', border: '1px solid transparent', padding: '0.5rem' }}
                    defaultValue={item.stock}
                    onBlur={(e) => handleUpdate(item.id, 'stock', e.target.value)}
                  />
                </td>
                <td>
                  <button 
                    className="btn btn-danger" 
                    style={{ padding: '0.4rem 0.6rem' }}
                    onClick={() => deleteItem(item.id)}
                    title="Delete Item"
                  >
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))}
            
            {/* New Row */}
            <tr style={{ backgroundColor: 'rgba(79, 70, 229, 0.1)' }}>
              <td>
                <input 
                  type="text" 
                  className="input" 
                  style={{ padding: '0.5rem' }}
                  placeholder="New item name..."
                  value={newRow.name}
                  onChange={(e) => setNewRow({...newRow, name: e.target.value})}
                  onKeyDown={(e) => e.key === 'Enter' && handleAddNew()}
                />
              </td>
              <td>
                <input 
                  type="number"
                  step="0.01" 
                  className="input" 
                  style={{ padding: '0.5rem' }}
                  placeholder="0.00"
                  value={newRow.retailPrice}
                  onChange={(e) => setNewRow({...newRow, retailPrice: e.target.value})}
                  onKeyDown={(e) => e.key === 'Enter' && handleAddNew()}
                />
              </td>
              <td>
                <input 
                  type="number" 
                  step="0.01"
                  className="input" 
                  style={{ padding: '0.5rem' }}
                  placeholder="0.00"
                  value={newRow.wholesalePrice}
                  onChange={(e) => setNewRow({...newRow, wholesalePrice: e.target.value})}
                  onKeyDown={(e) => e.key === 'Enter' && handleAddNew()}
                />
              </td>
              <td>
                <input 
                  type="number" 
                  step="0.01"
                  className="input" 
                  style={{ padding: '0.5rem' }}
                  placeholder="Stock kg"
                  value={newRow.stock}
                  onChange={(e) => setNewRow({...newRow, stock: e.target.value})}
                  onKeyDown={(e) => e.key === 'Enter' && handleAddNew()}
                />
              </td>
              <td>
                <button 
                  className="btn btn-primary" 
                  style={{ padding: '0.4rem 0.6rem' }}
                  onClick={handleAddNew}
                  title="Add Item"
                >
                  <Plus size={16} /> Add
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Inventory;
