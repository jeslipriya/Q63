import React, { useState } from 'react';
import './App.css';

function App() {
  const [items, setItems] = useState([]);
  const [inputValue, setInputValue] = useState('');

  // Add Item Logic
  const addItem = (e) => {
    e.preventDefault();
    
    // Validation: Ensure input is not empty or just whitespace
    if (inputValue.trim() === '') {
      return;
    }

    const newItem = {
      id: Date.now(),
      text: inputValue.trim(),
    };

    setItems([...items, newItem]);
    setInputValue(''); // Clear input field after adding
  };

  // Delete Item Logic (Enhancement)
  const deleteItem = (id) => {
    const updatedList = items.filter(item => item.id !== id);
    setItems(updatedList);
  };

  return (
    <div className="app-wrapper">
      <div className="list-card">
        <header>
          <h2>Grocery List</h2>
          <p>Organize your shopping effortlessly</p>
        </header>

        <form className="input-area" onSubmit={addItem}>
          <input
            type="text"
            placeholder="Enter item name..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
          />
          <button type="submit" className="add-btn">Add Item</button>
        </form>

        <div className="list-container">
          {items.length > 0 ? (
            <ul id="grocery-list">
              {items.map((item) => (
                <li key={item.id} className="list-item">
                  <span>{item.text}</span>
                  <button 
                    className="delete-btn" 
                    onClick={() => deleteItem(item.id)}
                    title="Remove item"
                  >
                    ✕
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <div className="empty-state">
              <p>Your list is empty. Start adding items!</p>
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="list-footer">
            <span>Total Items: {items.length}</span>
            <button className="clear-all" onClick={() => setItems([])}>Clear All</button>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;