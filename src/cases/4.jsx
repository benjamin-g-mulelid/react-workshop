import { useState } from 'react';

/**
 * This component has a lot of state.
 * Could we simplify this by using a single state variable for isIdle, isLoading, and isError?
 */
const FetchingExample = () => {
  const [isIdle, setIsIdle] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const [data, setData] = useState(null);

  const handleClick = async () => {
    setIsIdle(false);
    setIsLoading(true);

    try {
      const response = await fetchData();
      setData(response);
    } catch (err) {
      setIsError(true);
    } finally {
      setIsLoading(false);
      setIsIdle(true);
    }
  };

  return (
    <div>
      {isIdle && <button onClick={handleClick}>Fetch Data</button>}
      {isLoading && <p>Loading...</p>}
      {isError && <p>Error occurred</p>}
      {data && (
        <ul>
          {data.map((item, i) => <li key={i}>{item}</li>)}
        </ul>
      )}
    </div>
  );
};

const fetchData = async () => {
  return new Promise((resolve) => setTimeout(() => resolve(['apple', 'banana']), 1000));
};

export default FetchingExample;
