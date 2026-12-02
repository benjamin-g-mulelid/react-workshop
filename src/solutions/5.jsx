import { useState } from 'react';

const Counter = () => {
  const [count, setCount] = useState(0);

  /**
   * useEffect runs on every render if you do not pass a dependency array.
   * Since setCount triggers a new render, we get an infinite sequence of renders.
   * 
   * Fix this by adding an empty dependency array. useEffect still runs on the first render,
   * but it never runs again since it doesn't have any dependencies that can trigger it.
   */
  useEffect(() => {
    setCount(count + 1);
  }, []);

  return (
    <div>
      {count}
    </div>
  );
};

export default Counter;
