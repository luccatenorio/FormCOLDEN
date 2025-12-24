import React from 'react';
import { DollarSign, TrendingUp, Briefcase, Building } from 'lucide-react';

const Step2Financial = ({ formData, setFormData }) => {
    const options = [
        { value: '20k', label: 'Até R$ 20k', icon: DollarSign },
        { value: '50k', label: 'R$ 20k a R$ 50k', icon: TrendingUp },
        { value: '100k', label: 'R$ 50k a R$ 100k', icon: Briefcase },
        { value: '100k+', label: 'Acima de R$ 100k', icon: Building },
    ];

    const handleSelect = (value) => {
        setFormData({ ...formData, revenue: value });
    };

    return (
        <div className="fade-in">
            <h2>Qualificação Financeira</h2>
            <p className="subtitle">Qual o faturamento mensal aproximado da sua empresa?</p>

            <div className="card-grid">
                {options.map((option) => {
                    const Icon = option.icon;
                    return (
                        <div
                            key={option.value}
                            className={`selection-card ${formData.revenue === option.value ? 'selected' : ''}`}
                            onClick={() => handleSelect(option.value)}
                        >
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <div style={{
                                    background: formData.revenue === option.value ? 'rgba(0,0,0,0.2)' : 'rgba(255,255,255,0.1)',
                                    padding: '8px',
                                    borderRadius: '8px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center'
                                }}>
                                    <Icon size={20} color={formData.revenue === option.value ? '#000' : '#00f0ff'} />
                                </div>
                                <h3>{option.label}</h3>
                            </div>
                            <div style={{
                                width: '20px',
                                height: '20px',
                                borderRadius: '50%',
                                border: formData.revenue === option.value ? '5px solid #00f0ff' : '2px solid #333',
                                background: formData.revenue === option.value ? '#fff' : 'transparent'
                            }} />
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default Step2Financial;
