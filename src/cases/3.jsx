import { useState } from 'react';

/**
 * This shopping list lets the user add items to it,
 * but nothing is added when the 'Add Item' button is clicked.
 * Why is that, and how can we fix it so that the items are added and displayed?
 * 
 * Docs: https://react.dev/reference/react/useState
 * Solution: https://react.dev/reference/react/useState#updating-objects-and-arrays-in-state
 */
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