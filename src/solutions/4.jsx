import { useState } from 'react';

/**
 * This component has a lot of state.
 * Could we simplify this by using a single state variable for isIdle, isLoading, and isError?
 */
const FetchingExample = () => {
  const [status, setStatus] = useState('idle');
  const [data, setData] = useState(null);

  const handleClick = async () => {
    setStatus('loading');

    try {
      const response = await fetchData();
      setData(response);
    } catch (err) {
      setStatus('error');
    } finally {
      setStatus('idle');
    }
  };

  return (
    <div>
      {status === 'idle' && <button onClick={handleClick}>Fetch Data</button>}
      {status === 'loading' && <p>Loading...</p>}
      {status === 'error' && <p>Error occurred</p>}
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
