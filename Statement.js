import React, { useState } from 'react';

const EventRegistrationForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: ''
  });

  const [errors, setErrors] = useState({
    name: '',
    email: '',
    phone: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });

    // Clear error message when the field changes
    setErrors({ ...errors, [name]: '' });
  };

  const validate = () => {
    let isValid = true;
    let errors = {};

    // Name validation
    if (!/^[a-zA-Z\s]{3,}$/.test(formData.name)) {
      errors.name = 'Name must contain only letters and be at least 3 characters long.';
      isValid = false;
    }

    // Email validation
    if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(formData.email)) {
      errors.email = 'Please enter a valid email address.';
      isValid = false;
    }

    // Phone validation
    if (!/^\d{10}$/.test(formData.phone)) {
      errors.phone = 'Phone number must be exactly 10 digits.';
      isValid = false;
    }

    setErrors(errors);
    return isValid;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setIsSubmitted(true);
      alert("Form submitted successfully!");
    } else {
      setIsSubmitted(false);
    }
  };

  return (
    <div style={formStyle}>
      <h2>Event Registration</h2>
      <form onSubmit={handleSubmit} noValidate>
        <div style={fieldStyle}>
          <label>Name:</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
          />
          {errors.name && <span style={errorStyle}>{errors.name}</span>}
        </div>

        <div style={fieldStyle}>
          <label>Email:</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
          />
          {errors.email && <span style={errorStyle}>{errors.email}</span>}
        </div>

        <div style={fieldStyle}>
          <label>Phone:</label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
          />
          {errors.phone && <span style={errorStyle}>{errors.phone}</span>}
        </div>

        <button type="submit" disabled={isSubmitted}>Register</button>
      </form>
    </div>
  );
};

// Inline styles for simplicity
const formStyle = {
  maxWidth: '400px',
  margin: '20px auto',
  padding: '20px',
  border: '1px solid #ccc',
  borderRadius: '8px',
  backgroundColor: '#f9f9f9'
};

const fieldStyle = {
  marginBottom: '15px'
};

const errorStyle = {
  color: 'red',
  fontSize: '12px',
  marginTop: '5px',
  display: 'block'
};

export default EventRegistrationForm;
