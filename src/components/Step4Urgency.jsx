import React from 'react';

const Step4Urgency = ({ formData, setFormData }) => {
    const options = [
        { value: 'Imediato', label: 'Imediato (Começar agora)' },
        { value: '1 mês', label: 'Em até 1 mês' },
        { value: '3 meses', label: '1 a 3 meses' },
        { value: 'Sem pressa', label: 'Apenas pesquisando' },
    ];

    const handleSelect = (value) => {
        setFormData({ ...formData, urgency: value });
    };

    return (
        <div className="fade-in">
            <h2>Urgência do Projeto</h2>
            <p className="subtitle">Qual a sua urgência para concluir este projeto?</p>

            <div className="urgency-scale">
                {options.map((option, index) => (
                    <div
                        key={option.value}
                        className={`urgency-option ${formData.urgency === option.value ? 'selected' : ''}`}
                        onClick={() => handleSelect(option.value)}
                        style={{
                            opacity: formData.urgency && formData.urgency !== option.value ? 0.6 : 1,
                            transform: formData.urgency === option.value ? 'scale(1.02)' : 'scale(1)'
                        }}
                    >
                        {option.label}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Step4Urgency;
