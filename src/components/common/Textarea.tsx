import React from 'react';
import './styles/Textarea.css';

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  id: string;
  error?: string;
}

const Textarea: React.FC<TextareaProps> = ({ label, id, error, ...props }) => {
  return (
    <div className="form-group">
      <label htmlFor={id}>{label}</label>
      <textarea id={id} className={`textarea-field ${error ? 'textarea-error' : ''}`} {...props} />
      {error && <p className="error-message">{error}</p>}
    </div>
  );
};

export default Textarea;
