import { useState } from 'react';

const Counter = () => {
  const [count, setCount] = useState(0);
  
  /**
   * setCount schedules a rerender with the new count,
   * however the console.log() statement runs before the rerender has happened.
   * This means that the console is using the old value.
   * 
   * To fix this, store the new value in a variable.
   * Remember to be careful when accessing state while waiting for a rerender.
   */
  const increaseCount = () => {
    const nextCount = count + 1;
    setCount(nextCount);
    console.log({ nextCount });
  }

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={increaseCount}>+</button>
    </div>
  )
}

export default Counter;
