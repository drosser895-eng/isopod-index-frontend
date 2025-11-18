import React from 'react';
import './styles/Input.css';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  id: string;
  error?: string;
}

const Input: React.FC<InputProps> = ({ label, id, error, ...props }) => {
  return (
    <div className="form-group">
      <label htmlFor={id}>{label}</label>
      <input id={id} className={`input-field ${error ? 'input-error' : ''}`} {...props} />
      {error && <p className="error-message">{error}</p>}
    </div>
  );
};

export default Input;
