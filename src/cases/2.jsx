import { useState } from 'react';

const ShoppingList = () => {
  const [items, setItems] = useState(['apple', 'banana']);
  
  const handleAddItem = (item) => {
    items.push(item);
    setItems(items);
  }

  return (
    <div>
      <ul>
        {items.map((item, i) => 
          <li key={i}>{item}</li>
        )}
      </ul>

      <NewItemForm handleAddItem={handleAddItem} />
    </div>
  )
}

const NewItemForm = ({ handleAddItem }) => {
  const [item, setItem] = useState('');

  return (
    <div>
      <input value={item} onChange={e => setItem(e.target.value)} />
      <button onClick={() => handleAddItem(item)}>Add Item</button>
    </div>
  )
}

export default ShoppingList;