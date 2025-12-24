import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Send } from 'lucide-react';
import Step1Identification from './components/Step1Identification';
import Step2Financial from './components/Step2Financial';
import Step3Decision from './components/Step3Decision';
import Step4Urgency from './components/Step4Urgency';
import ThankYou from './components/ThankYou';

function App() {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    whatsapp: '',
    website: '',
    revenue: '',
    decisionMaker: '',
    urgency: ''
  });
  const [errors, setErrors] = useState({});

  const totalSteps = 4;

  const validateStep = (step) => {
    const newErrors = {};
    let isValid = true;

    if (step === 1) {
      if (!formData.name.trim()) {
        newErrors.name = 'Nome é obrigatório';
        isValid = false;
      }
      if (!formData.whatsapp.trim()) {
        newErrors.whatsapp = 'WhatsApp é obrigatório';
        isValid = false;
      } else {
        // Strict validation: check for sequential/repeated numbers
        const cleanNumber = formData.whatsapp.replace(/\D/g, '');
        if (cleanNumber.length < 10) {
          newErrors.whatsapp = 'Número inválido';
          isValid = false;
        } else if (/^(\d)\1+$/.test(cleanNumber)) { // All same digits
          newErrors.whatsapp = 'Número inválido (repetido)';
          isValid = false;
        } else if ('0123456789'.includes(cleanNumber) || '9876543210'.includes(cleanNumber)) { // Sequential
          // This simple check might be too aggressive for partial sequences, but user asked to block "12345678"
          // Let's check if the number is exactly a sequence
          if (cleanNumber === '12345678901'.slice(0, cleanNumber.length)) {
            newErrors.whatsapp = 'Número inválido (sequencial)';
            isValid = false;
          }
        }
      }
    }

    if (step === 2 && !formData.revenue) {
      isValid = false; // Just disable button, no error msg needed usually for cards
    }

    if (step === 3 && !formData.decisionMaker) {
      isValid = false;
    }

    if (step === 4 && !formData.urgency) {
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
    } else {
      window.location.href = 'https://coldenco.vercel.app';
    }
  };

  const handleSubmit = async () => {
    if (!validateStep(currentStep)) return;

    setIsSubmitting(true);

    // Format WhatsApp with +55
    const cleanPhone = formData.whatsapp.replace(/\D/g, '');
    const formattedData = {
      ...formData,
      whatsapp: `+55${cleanPhone}`
    };

    try {
      await fetch('https://grupovip-n8n.fcr6i4.easypanel.host/webhook/e1ba2317-b918-4ae6-9c9b-9c6965702610', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formattedData),
      });
      setCurrentStep(5); // Show Thank You
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('Erro ao enviar formulário. Tente novamente.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <Step1Identification formData={formData} setFormData={setFormData} errors={errors} setErrors={setErrors} />;
      case 2:
        return <Step2Financial formData={formData} setFormData={setFormData} />;
      case 3:
        return <Step3Decision formData={formData} setFormData={setFormData} />;
      case 4:
        return <Step4Urgency formData={formData} setFormData={setFormData} />;
      case 5:
        return <ThankYou />;
      default:
        return <Step1Identification formData={formData} setFormData={setFormData} errors={errors} setErrors={setErrors} />;
    }
  };

  const isStepValid = () => {
    if (currentStep === 1) return formData.name && formData.whatsapp && !errors.name && !errors.whatsapp;
    if (currentStep === 2) return formData.revenue;
    if (currentStep === 3) return formData.decisionMaker;
    if (currentStep === 4) return formData.urgency;
    return true;
  };

  return (
    <div className="container">
      <div className="logo-container">
        <img src="https://i.ibb.co/C3gNfbyZ/Chat-GPT-Image-24-de-nov-de-2025-21-31-07.png" alt="Colden IA Solutions" className="logo" />
      </div>

      {currentStep <= totalSteps && (
        <div className="step-indicator">
          <div className="step-bar"></div>
          <div
            className="step-progress"
            style={{ width: `${((currentStep - 1) / (totalSteps - 1)) * 100}%` }}
          ></div>
          {[1, 2, 3, 4].map((step) => (
            <div
              key={step}
              className={`step-dot ${step <= currentStep ? 'active' : ''} ${step < currentStep ? 'completed' : ''}`}
            />
          ))}
        </div>
      )}

      {renderStep()}

      {currentStep <= totalSteps && (
        <div style={{ marginTop: '30px' }}>
          {currentStep < totalSteps ? (
            <button
              className="btn-primary"
              onClick={handleNext}
              disabled={!isStepValid()}
              style={{ opacity: isStepValid() ? 1 : 0.5, cursor: isStepValid() ? 'pointer' : 'not-allowed' }}
            >
              Próximo <ArrowRight size={18} style={{ marginLeft: '8px', verticalAlign: 'middle' }} />
            </button>
          ) : (
            <button
              className="btn-primary"
              onClick={handleSubmit}
              disabled={isSubmitting || !isStepValid()}
              style={{ opacity: !isSubmitting && isStepValid() ? 1 : 0.5 }}
            >
              {isSubmitting ? 'Enviando...' : (
                <>
                  Finalizar <Send size={18} style={{ marginLeft: '8px', verticalAlign: 'middle' }} />
                </>
              )}
            </button>
          )}

          <button className="btn-back" onClick={handleBack} style={{ marginTop: '15px', width: '100%', justifyContent: 'center' }}>
            <ArrowLeft size={16} /> Voltar
          </button>
        </div>
      )}
    </div>
  );
}

export default App;
