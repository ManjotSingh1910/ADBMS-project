import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getPayment, processPayment } from '../api/payments';

export default function Payment() {
  const { bookingId } = useParams();
  const [payment, setPayment] = useState(null);

  useEffect(() => {
    if (!bookingId) return;
    getPayment(bookingId).then(res => setPayment(res.data)).catch(() => setPayment(null));
  }, [bookingId]);

  if (!bookingId) return <div style={{padding:20}}>Missing booking id</div>;

  return (
    <div style={{ padding: 20 }}>
      <h2>Payment</h2>
      {payment ? (
        <pre style={{ whiteSpace: 'pre-wrap' }}>{JSON.stringify(payment, null, 2)}</pre>
      ) : (
        <div>No payment found. You can proceed to pay via the booking flow.</div>
      )}
    </div>
  );
}
