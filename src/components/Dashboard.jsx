import React from 'react';
import { useShop } from '../store/ShopContext';
import { IndianRupee, AlertTriangle, PackageSearch, RefreshCw, Trash2 } from 'lucide-react';

const Dashboard = () => {
  const { inventory, dailyIncome, resetDailyIncome, incomeHistory, deleteIncomeRecord, clearIncomeHistory } = useShop();

  const totalItems = inventory.length;
  // Adjusted low stock threshold from 10 to 5kg for bulk items
  const lowStockItems = inventory.filter(item => item.stock < 5);

  return (
    <div className="grid grid-cols-2">
      {/* Income Card */}
      <div className="card glass">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-4 rounded-full" style={{ backgroundColor: 'rgba(16, 185, 129, 0.2)', color: '#10B981' }}>
              <IndianRupee size={32} />
            </div>
            <div>
              <h3 className="text-muted text-sm uppercase tracking-wide">Daily Income</h3>
              <p className="text-4xl font-bold mt-1 text-main">₹{dailyIncome.toFixed(2)}</p>
            </div>
          </div>
          <button 
            onClick={resetDailyIncome}
            className="btn btn-secondary flex items-center gap-2"
            title="Reset Daily Income to 0 and store it"
          >
            <RefreshCw size={18} />
            Reset
          </button>
        </div>
      </div>

      {/* Inventory Stats */}
      <div className="card glass">
        <div className="flex items-center gap-4">
          <div className="p-4 rounded-full" style={{ backgroundColor: 'rgba(79, 70, 229, 0.2)', color: '#4F46E5' }}>
            <PackageSearch size={32} />
          </div>
          <div>
            <h3 className="text-muted text-sm uppercase tracking-wide">Total Products</h3>
            <p className="text-4xl font-bold mt-1 text-main">{totalItems}</p>
          </div>
        </div>
      </div>

      {/* Low Stock Alerts */}
      <div className="card glass" style={{ gridColumn: '1 / -1' }}>
        <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
          <AlertTriangle color="#F59E0B" /> Low Stock Alerts (Under 5kg)
        </h3>
        
        {lowStockItems.length === 0 ? (
          <p className="text-muted">All items are well stocked.</p>
        ) : (
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Item Name</th>
                  <th>Current Stock</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {lowStockItems.map(item => (
                  <tr key={item.id}>
                    <td className="font-bold">{item.name}</td>
                    <td>{item.stock} kg</td>
                    <td>
                      <span className="badge badge-danger">Low Stock</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Income History */}
      <div className="card glass" style={{ gridColumn: '1 / -1' }}>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <IndianRupee color="#10B981" /> Income History
          </h3>
          {incomeHistory.length > 0 && (
            <button 
              onClick={clearIncomeHistory}
              className="btn btn-danger"
              style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}
              title="Clear all income history"
            >
              <Trash2 size={16} />
              Clear All
            </button>
          )}
        </div>
        
        {incomeHistory.length === 0 ? (
          <p className="text-muted">No income history available.</p>
        ) : (
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Amount</th>
                  <th>Timestamp</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {incomeHistory.map(record => (
                  <tr key={record.id}>
                    <td className="font-bold">{record.date}</td>
                    <td className="text-main font-bold">₹{record.amount.toFixed(2)}</td>
                    <td className="text-muted text-sm">{new Date(record.timestamp).toLocaleTimeString()}</td>
                    <td>
                      <button 
                        onClick={() => deleteIncomeRecord(record.id)}
                        className="btn-icon"
                        style={{ background: 'transparent', border: 'none', color: '#EF4444', cursor: 'pointer' }}
                        title="Delete record"
                      >
                        <Trash2 size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
