import { useState } from 'react';

const Name = () => {
  const [firstName, setFirstName] = useState('Taylor');
  const [lastName, setLastName] = useState('Swift');

  /**
   * We can compute the full name from state,
   * there is no need to have a separate state variable and an effect that calculates it.
   */
  const fullName = firstName + ' ' + lastName;

  return (
    <div>
      {fullName}
    </div>
  );
};

export default Name;
