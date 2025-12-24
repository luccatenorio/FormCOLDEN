import React from 'react';
import { User, Phone, Globe } from 'lucide-react';

const Step1Identification = ({ formData, setFormData, errors, setErrors }) => {
  
  const formatPhone = (value) => {
    // Remove non-digits
    const digits = value.replace(/\D/g, '');
    
    // Limit to 11 digits
    const limited = digits.slice(0, 11);
    
    // Apply mask (99) 9 9999-9999
    let formatted = limited;
    if (limited.length > 0) {
      formatted = `(${limited.slice(0, 2)}`;
      if (limited.length > 2) {
        formatted += `) ${limited.slice(2, 3)}`;
      }
      if (limited.length > 3) {
        formatted += ` ${limited.slice(3, 7)}`;
      }
      if (limited.length > 7) {
        formatted += `-${limited.slice(7)}`;
      }
    }
    return formatted;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    if (name === 'whatsapp') {
      const formatted = formatPhone(value);
      setFormData({ ...formData, [name]: formatted });
      
      // Clear error on change
      if (errors.whatsapp) {
        setErrors({ ...errors, whatsapp: '' });
      }
    } else {
      setFormData({ ...formData, [name]: value });
      if (errors[name]) {
        setErrors({ ...errors, [name]: '' });
      }
    }
  };

  return (
    <div className="fade-in">
      <h2>Identificação</h2>
      <p className="subtitle">Para começarmos, precisamos saber quem você é.</p>
      
      <div className="form-group">
        <label>Nome Completo *</label>
        <div style={{ position: 'relative' }}>
          <User size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#a0a0a0' }} />
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Seu nome completo"
            style={{ paddingLeft: '44px' }}
            className={errors.name ? 'error' : ''}
          />
        </div>
        {errors.name && <div className="error-msg">{errors.name}</div>}
      </div>

      <div className="form-group">
        <label>WhatsApp *</label>
        <div style={{ position: 'relative' }}>
          <Phone size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#a0a0a0' }} />
          <input
            type="text"
            name="whatsapp"
            value={formData.whatsapp}
            onChange={handleChange}
            placeholder="(99) 9 9999-9999"
            style={{ paddingLeft: '44px' }}
            className={errors.whatsapp ? 'error' : ''}
            maxLength={16} 
          />
        </div>
        {errors.whatsapp && <div className="error-msg">{errors.whatsapp}</div>}
      </div>

      <div className="form-group">
        <label>Website (Opcional)</label>
        <div style={{ position: 'relative' }}>
          <Globe size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#a0a0a0' }} />
          <input
            type="text"
            name="website"
            value={formData.website}
            onChange={handleChange}
            placeholder="www.suaempresa.com.br"
            style={{ paddingLeft: '44px' }}
          />
        </div>
      </div>
    </div>
  );
};

export default Step1Identification;
