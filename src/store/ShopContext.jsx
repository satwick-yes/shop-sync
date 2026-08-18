import React, { createContext, useContext, useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { doc, onSnapshot, setDoc } from 'firebase/firestore';
import { db } from '../firebase';

const ShopContext = createContext();

export const useShop = () => {
  return useContext(ShopContext);
};

export const ShopProvider = ({ children }) => {
  const [inventory, setInventory] = useState([]);
  const [dailyIncome, setDailyIncome] = useState(0);
  const [recentSales, setRecentSales] = useState([]);
  const [incomeHistory, setIncomeHistory] = useState([]);

  // Fetch real-time data from Firestore
  useEffect(() => {
    const unsub = onSnapshot(doc(db, 'shop', 'data'), (docSnap) => {
      if (docSnap.exists()) {
        const data = docSnap.data();
        
        // Ensure defaults if document exists but is missing some fields
        setInventory(data.inventory || []);
        
        const today = new Date().toLocaleDateString();
        if (data.dailyIncome && data.dailyIncome.date === today) {
          setDailyIncome(data.dailyIncome.amount || 0);
        } else {
          // If the date is different or undefined, keep it at 0
          setDailyIncome(0);
        }
        
        setRecentSales(data.recentSales || []);
        setIncomeHistory(data.incomeHistory || []);
      } else {
        // Initialize Firestore with default data if document does not exist
        const defaultData = {
          inventory: [
            { id: '1', name: 'Sample Item', retailPrice: 100, wholesalePrice: 80, stock: 50 }
          ],
          dailyIncome: { date: new Date().toLocaleDateString(), amount: 0 },
          recentSales: [],
          incomeHistory: []
        };
        setDoc(doc(db, 'shop', 'data'), defaultData);
      }
    });

    return () => unsub();
  }, []);

  // Helper to save updates to Firestore
  const saveToFirestore = async (newData) => {
    try {
      await setDoc(doc(db, 'shop', 'data'), newData, { merge: true });
    } catch (error) {
      console.error("Error writing to Firestore:", error);
    }
  };

  // Inventory Actions
  const addItem = (item) => {
    const newInventory = [...inventory, { ...item, id: uuidv4() }];
    saveToFirestore({ inventory: newInventory });
  };

  const updateItem = (id, updatedItem) => {
    const newInventory = inventory.map(item => item.id === id ? { ...item, ...updatedItem } : item);
    saveToFirestore({ inventory: newInventory });
  };

  const deleteItem = (id) => {
    const newInventory = inventory.filter(item => item.id !== id);
    saveToFirestore({ inventory: newInventory });
  };

  // Billing Actions
  const processSale = (cartItems) => {
    let totalSaleAmount = 0;
    
    // Create new inventory state by subtracting sold quantities
    const newInventory = inventory.map(item => {
      const cartItem = cartItems.find(ci => ci.id === item.id);
      if (cartItem) {
        totalSaleAmount += (cartItem.price * cartItem.quantity);
        return { ...item, stock: item.stock - cartItem.quantity };
      }
      return item;
    });

    const today = new Date().toLocaleDateString();
    const newDailyIncomeAmount = dailyIncome + totalSaleAmount;
    
    // Add to recent sales
    const newSale = {
      id: uuidv4(),
      items: cartItems,
      total: totalSaleAmount,
      timestamp: new Date().toISOString()
    };
    const newRecentSales = [newSale, ...recentSales].slice(0, 50); // Keep last 50 sales

    saveToFirestore({
      inventory: newInventory,
      dailyIncome: { date: today, amount: newDailyIncomeAmount },
      recentSales: newRecentSales
    });
  };

  const resetDailyIncome = () => {
    const today = new Date().toLocaleDateString();
    const newHistoryRecord = {
      id: uuidv4(),
      date: today,
      amount: dailyIncome,
      timestamp: new Date().toISOString()
    };
    
    const newHistory = [newHistoryRecord, ...incomeHistory];
    
    saveToFirestore({
      dailyIncome: { date: today, amount: 0 },
      incomeHistory: newHistory
    });
  };

  const deleteIncomeRecord = (id) => {
    const newHistory = incomeHistory.filter(record => record.id !== id);
    saveToFirestore({ incomeHistory: newHistory });
  };

  const clearIncomeHistory = () => {
    saveToFirestore({ incomeHistory: [] });
  };

  const value = {
    inventory,
    dailyIncome,
    recentSales,
    incomeHistory,
    addItem,
    updateItem,
    deleteItem,
    processSale,
    resetDailyIncome,
    deleteIncomeRecord,
    clearIncomeHistory
  };

  return (
    <ShopContext.Provider value={value}>
      {children}
    </ShopContext.Provider>
  );
};
