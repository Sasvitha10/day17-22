import React, { useState } from 'react';

export const Signup2 = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        num: "",
        uname: "",
        pass: "",
        cpass: ""
    });

    const [errors, setErrors] = useState({
        name: "",
        pass: "",
        cpass: ""
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));

        if (name === "pass") {
            if (value.length === 0) {
                setErrors(prev => ({ ...prev, pass: "" })); 
            } else if (value.length < 8 || value.length > 15) {
                setErrors(prev => ({ ...prev, pass: "Password length must be between 8-15 characters." }));
            } else if (!(/[0-9]/.test(value))) {
                setErrors(prev => ({ ...prev, pass: "Password must include a digit (0-9)." }));
            } else if (!(/[!@#$%^&*]/.test(value))) {
                setErrors(prev => ({ ...prev, pass: "Password must contain one special character." }));
            } else {
                setErrors(prev => ({ ...prev, pass: "" })); 
            }

            setFormData(prev => ({ ...prev, cpass: "" }));
            setErrors(prev => ({ ...prev, cpass: "" }));
        }

        if (name === "cpass") {
            if (value !== formData.pass) {
                setErrors(prev => ({ ...prev, cpass: "Confirm password does not match." }));
            } else {
                setErrors(prev => ({ ...prev, cpass: "" }));
            }
        }

        if (name === "name" && value.trim() !== "") {
            setErrors(prev => ({ ...prev, name: "" }));
        }
    };

    const handleBlur = (e) => {
        const { name, value } = e.target;
        if (name === "name" && value.trim() === "") {
            setErrors(prev => ({ ...prev, name: "Name is required." }));
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (errors.name || errors.pass || errors.cpass || !formData.name) {
            alert("Please fix the validation errors before submitting.");
            return;
        }
        alert("Successful Registration!");
    };

    // 3. Determine if Confirm Password should stay locked
    // Locked if there's an active error OR if the field is completely empty
    const isConfirmPasswordDisabled = errors.pass !== "" || formData.pass === "";

    return (
        <div style={styles.container}>
            <form onSubmit={handleSubmit} style={styles.formCard}>
                <h2 style={styles.title}>Create Account</h2>
                
                <table style={styles.table}>
                    <tbody>
                        <tr>
                            <td>
                                <input type="text" 
                                name="name" 
                                placeholder="Enter your name" 
                                value={formData.name} 
                                onChange={handleChange} 
                                onBlur={handleBlur} 
                                style={styles.input}/> 
                                {errors.name && <small style={styles.errorText}>{errors.name}</small>}
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <input type="email" name="email" placeholder='Enter your email id' value={formData.email} onChange={handleChange} required style={styles.input}/>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <input type="text" name="num" placeholder="Enter your phone number" value={formData.num} onChange={handleChange} style={styles.input}/>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <input type="text" name="uname" placeholder='Enter your username' value={formData.uname} onChange={handleChange} required style={styles.input}/>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <input 
                                    type="password" 
                                    name="pass" 
                                    placeholder="Password" 
                                    value={formData.pass} 
                                    onChange={handleChange} 
                                    style={styles.input}
                                    required
                                />
                                {errors.pass && <small style={styles.errorText}>{errors.pass}</small>}
                            </td>
                        </tr>
                        <tr>
                            <td>
                                {/* 4. Added dynamic binding to the disabled property */}
                                <input 
                                    type="password" 
                                    name="cpass" 
                                    placeholder={isConfirmPasswordDisabled ? "🔒 Unlock by entering a valid password" : "Confirm Password"} 
                                    value={formData.cpass} 
                                    onChange={handleChange} 
                                    disabled={isConfirmPasswordDisabled}
                                    style={{
                                        ...styles.input,
                                        ...(isConfirmPasswordDisabled ? styles.disabledInput : {})
                                    }}
                                    required
                                />
                                {errors.cpass && <small style={styles.errorText}>{errors.cpass}</small>}
                            </td>
                        </tr>
                        <tr>
                            <td style={{ textAlign: 'center', paddingTop: '15px' }}>
                                <button type="submit" style={styles.submitBtn}>Sign Up</button>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </form>
        </div>
    );
};

const styles = {
    container: { display: "flex", justifyContent: "center", alignItems: "center", minHeight: "100vh", backgroundColor: "#f3f4f6", fontFamily: "Arial, sans-serif" },
    formCard: { backgroundColor: "#fff", padding: "25px", borderRadius: "12px", boxShadow: "0 4px 12px rgba(0,0,0,0.1)", width: "320px" },
    title: { textAlign: "center", color: "#333", marginBottom: "20px" },
    table: { width: "100%" },
    input: { width: "100%", padding: "10px", margin: "6px 0", borderRadius: "6px", border: "1px solid #ccc", boxSizing: "border-box", fontSize: "14px", transition: "all 0.2s ease" },
    disabledInput: { backgroundColor: "#f3f4f6", border: "1px solid #e5e7eb", color: "#9ca3af", cursor: "not-allowed" },
    errorText: { color: "#dc2626", fontSize: "12px", display: "block", marginTop: "2px", marginBottom: "4px", fontWeight: "500" },
    submitBtn: { width: "100%", padding: "10px", backgroundColor: "#2563eb", color: "#fff", border: "none", borderRadius: "6px", fontSize: "16px", fontWeight: "bold", cursor: "pointer" }
};