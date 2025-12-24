import React from 'react';
import { CheckCircle } from 'lucide-react';

const ThankYou = () => {
    return (
        <div className="fade-in" style={{ textAlign: 'center', padding: '40px 0' }}>
            <CheckCircle size={64} color="#00ff88" style={{ marginBottom: '20px' }} />
            <h2>Obrigado!</h2>
            <p className="subtitle" style={{ fontSize: '18px' }}>
                Em breve entraremos em contato.
            </p>
        </div>
    );
};

export default ThankYou;
