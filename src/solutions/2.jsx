import { useState } from 'react';

const ShoppingList = () => {
  const [items, setItems] = useState(['apple', 'banana']);
  
  /**
   * React relies on the identity of the variable to see if it has changed.
   * Even though we added an item to the list by calling .push(), it was still the same object.
   * This led React to believe that nothing had changed.
   * 
   * The solution is to avoid mutating state. State should always be replaced so that React gets a fresh new object.
   * We do this by destructuring the existing list, creating an entirely new list with the existing items and the new item.
   */
  const handleAddItem = (item) => {
    setItems([...items, item]);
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