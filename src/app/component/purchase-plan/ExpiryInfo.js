import { useEffect, useState } from 'react';

const ExpiryInfo = ({ expiryDate }) => {
  const [weeksLeft, setWeeksLeft] = useState(null);

  useEffect(() => {
    if (!expiryDate) return;

    const now = new Date();
    const expiry = new Date(expiryDate);
    const diffTime = expiry.getTime() - now.getTime();
    const diffWeeks = Math.ceil(diffTime / (1000 * 60 * 60 * 24 * 7)); // ms → weeks

    setWeeksLeft(diffWeeks);
  }, [expiryDate]);

  if (!expiryDate) return <p>No expiry date set.</p>;

  return (
    <p>
      {weeksLeft > 0
        ? `${weeksLeft} week${weeksLeft > 1 ? 's' : ''}`
        : 'Subscription expired'}
    </p>
  );
};

export default ExpiryInfo;
