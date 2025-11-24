import React from 'react';

const Input = ({ label, type = 'text', ...props }) => {
  return (
    <div className="mb-4">
      {label && <label className="label">{label}</label>}
      <input className="input" type={type} {...props} />
    </div>
  );
};

export default Input;
