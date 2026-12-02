/**
 * This counter doesn't show the new count.
 * Why is that, and how can we fix it?
 */
const Counter = () => {
  const count = 0;
  
  const increaseCount = () => {
    count++;
  };

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={increaseCount}>+</button>
    </div>
  );
};

export default Counter;
