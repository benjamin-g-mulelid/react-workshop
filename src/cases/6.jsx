import { useState, useEffect } from 'react';

/**
 * Is it possible to simplify this component?
 * Do we need an effect?
 * 
 * Docs: https://react.dev/learn/you-might-not-need-an-effect
 * Solution: https://react.dev/learn/you-might-not-need-an-effect#updating-state-based-on-props-or-state
 */
const Name = () => {
  const [firstName, setFirstName] = useState('Taylor');
  const [lastName, setLastName] = useState('Swift');
  const [fullName, setFullName] = useState('');

  useEffect(() => {
    setFullName(firstName + ' ' + lastName);
  }, [firstName, lastName]);

  return (
    <div>
      {fullName}
    </div>
  );
};

export default Name;
