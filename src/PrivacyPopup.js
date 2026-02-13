import React, { useState } from 'react';

const PrivacyPopup = () => {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div style={{
      position: 'fixed', bottom: '20px', left: '20px', right: '20px',
      backgroundColor: '#333', color: 'white', padding: '20px',
      border: '1px solid #4CAF50', borderRadius: '10px', zIndex: 1000
    }}>
      <p>Ta strona korzysta z plików cookie oraz zbiera dane o lokalizacji w celu poprawnego działania radia.</p>
      <button 
        onClick={() => setIsVisible(false)}
        style={{ backgroundColor: '#4CAF50', color: 'white', border: 'none', padding: '10px 20px', cursor: 'pointer' }}
      >
        Akceptuję i zamykam
      </button>
    </div>
  );
};

export default PrivacyPopup;