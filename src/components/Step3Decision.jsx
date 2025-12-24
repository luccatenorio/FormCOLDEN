import React from 'react';
import { CheckCircle, XCircle } from 'lucide-react';

const Step3Decision = ({ formData, setFormData }) => {
    const handleSelect = (value) => {
        setFormData({ ...formData, decisionMaker: value });
    };

    return (
        <div className="fade-in">
            <h2>Tomada de Decisão</h2>
            <p className="subtitle">Você é o tomador de decisão para implementar IA na empresa?</p>

            <div className="card-grid">
                <div
                    className={`selection-card ${formData.decisionMaker === 'Sim' ? 'selected' : ''}`}
                    onClick={() => handleSelect('Sim')}
                >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <CheckCircle size={24} color={formData.decisionMaker === 'Sim' ? '#000' : '#00ff88'} />
                        <h3>Sim, sou eu</h3>
                    </div>
                </div>

                <div
                    className={`selection-card ${formData.decisionMaker === 'Não' ? 'selected' : ''}`}
                    onClick={() => handleSelect('Não')}
                >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <XCircle size={24} color={formData.decisionMaker === 'Não' ? '#000' : '#ff4d4d'} />
                        <h3>Não, preciso consultar</h3>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Step3Decision;
