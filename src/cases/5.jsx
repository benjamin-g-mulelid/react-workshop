import { useState, useEffect } from 'react';

/**
 * This counter produces a "Maximum update depth exceeded" error.
 * How can we fix this? We only want the effect to run one time when the counter renders.
 * 
 * Docs: https://react.dev/reference/react/useEffect
 * Solution: https://react.dev/reference/react/useEffect#my-effect-keeps-re-running-in-an-infinite-cycle
 */
const Counter = () => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    setCount(count + 1);
  });

  return (
    <div>
      {count}
    </div>
  );
};

export default Counter;
