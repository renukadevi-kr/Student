import React, { useState } from 'react';

const EventRegistrationForm = () => {
    const nameRegex = /^[A-Za-z]+$/; // Only letters
    const emailRegex = /^\S+@\S+\.\S+$/; // Email format
    const phoneRegex = /^\d{10}$/; // Exactly 10 digits

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [nameError, setNameError] = useState(false);
    const [emailError, setEmailError] = useState(false);
    const [phoneError, setPhoneError] = useState(false);

    const handleNameChange = (e) => {
setName(e.target.value);
        if (e.target.value.length< 3 || !nameRegex.test(e.target.value)) {
setNameError(true);
        } else {
setNameError(false);
        }
    };

    const handleEmailChange = (e) => {
setEmail(e.target.value);
        if (!emailRegex.test(e.target.value)) {
setEmailError(true);
        } else {
setEmailError(false);
        }
    };

    const handlePhoneChange = (e) => {
setPhone(e.target.value);
        if (!phoneRegex.test(e.target.value)) {
setPhoneError(true);
        } else {
setPhoneError(false);
        }
    };

    const handleSubmit = (e) => {
e.preventDefault();
        if (!nameError&& !emailError&& !phoneError) {
alert("Form submitted successfully!");
            // Reset form fields
setName('');
setEmail('');
setPhone('');
        } else {
alert("Please correct the errors before submitting.");
        }
    };

    return (
<div>
<h2>Event Registration Form</h2>
<form onSubmit={handleSubmit}>
<div>
<label>Name:</label>
<input type="text" value={name} onChange={handleNameChange} />
                    {nameError&&<p style={{ color: "red" }}>Name must be at least 3 characters and contain only letters.</p>}
</div>
<div>
<label>Email:</label>
<input type="email" value={email} onChange={handleEmailChange} />
                    {emailError&&<p style={{ color: "red" }}>Invalid email format.</p>}
</div>
<div>
<label>Phone Number:</label>
<input type="text" value={phone} onChange={handlePhoneChange} />
                    {phoneError&&<p style={{ color: "red" }}>Phone number must be exactly 10 digits.</p>}
</div>
<button type="submit">Submit</button>
</form>
</div>
    );
};

export default EventRegistrationForm;

