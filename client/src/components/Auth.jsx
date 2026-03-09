import React, { useState, useEffect } from 'react';
import { Eye, EyeOff } from 'lucide-react';

// Add Montserrat font
const fontLink = document.createElement('link');
fontLink.href = 'https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;700&display=swap';
fontLink.rel = 'stylesheet';
document.head.appendChild(fontLink);

const SlidingAuthForm = () => {
    const [isRightPanelActive, setIsRightPanelActive] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const handleSignUpClick = () => {
        setIsRightPanelActive(true);
        setShowPassword(false);
    };
    const handleSignInClick = () => {
        setIsRightPanelActive(false);
        setShowPassword(false);
    };

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: ''
    });
    const [error, setError] = useState('');

    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleAuth = async (isRegister) => {
        setError('');
        const endpoint = isRegister ? '/api/register' : '/api/login';

        try {
            const response = await fetch(`https://pupa-intern.onrender.com${endpoint}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(isRegister ? formData : { email: formData.email, password: formData.password })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Authentication failed');
            }

            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify(data.user));
            window.location.reload();
        } catch (err) {
            setError(err.message);
        }
    };

    // --- Inline Styles ---
    const styles = {
        container: {
            backgroundColor: '#fff',
            borderRadius: '10px',
            boxShadow: '0 14px 28px rgba(0,0,0,0.25), 0 10px 10px rgba(0,0,0,0.22)',
            position: 'relative',
            overflow: 'hidden',
            width: '768px',
            maxWidth: '100%',
            minHeight: '480px',
            margin: '20px auto',
            fontFamily: '"Montserrat", sans-serif'
        },
        formContainer: {
            position: 'absolute',
            top: 0,
            height: '100%',
            transition: 'all 0.6s ease-in-out'
        },
        signInContainer: {
            left: 0,
            width: '50%',
            zIndex: 2,
            transform: isRightPanelActive ? 'translateX(100%)' : 'none',
            opacity: isRightPanelActive ? 0 : 1
        },
        signUpContainer: {
            left: 0,
            width: '50%',
            opacity: isRightPanelActive ? 1 : 0,
            zIndex: isRightPanelActive ? 5 : 1,
            transform: isRightPanelActive ? 'translateX(100%)' : 'none',
        },
        overlayContainer: {
            position: 'absolute',
            top: 0,
            left: '50%',
            width: '50%',
            height: '100%',
            overflow: 'hidden',
            transition: 'transform 0.6s ease-in-out',
            zIndex: 100,
            transform: isRightPanelActive ? 'translateX(-100%)' : 'none'
        },
        overlay: {
            background: '#FF416C',
            background: 'linear-gradient(to right, #FF4B2B, #FF416C)',
            backgroundRepeat: 'no-repeat',
            backgroundSize: 'cover',
            backgroundPosition: '0 0',
            color: '#FFFFFF',
            position: 'relative',
            left: '-100%',
            height: '100%',
            width: '200%',
            transform: isRightPanelActive ? 'translateX(50%)' : 'translateX(0)',
            transition: 'transform 0.6s ease-in-out'
        },
        overlayPanel: {
            position: 'absolute',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexDirection: 'column',
            padding: '0 40px',
            textAlign: 'center',
            top: 0,
            height: '100%',
            width: '50%',
            transition: 'transform 0.6s ease-in-out',
            boxSizing: 'border-box'
        },
        p: {
            fontSize: '14px',
            fontWeight: 300,
            lineHeight: '20px',
            letterSpacing: '0.5px',
            margin: '20px 0 30px',
            width: '100%'
        },
        form: {
            backgroundColor: '#FFFFFF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexDirection: 'column',
            padding: '0 50px',
            height: '100%',
            textAlign: 'center'
        },
        input: {
            backgroundColor: '#ffffffff',
            border: 'none',
            outline: 'none',
            padding: '12px 15px',
            margin: '8px 0',
            width: '100%',
            borderRadius: '8px',
            boxSizing: 'border-box'
        },
        inputWrapper: {
            position: 'relative',
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            boxSizing: 'border-box'
        },
        eyeIcon: {
            position: 'absolute',
            right: '15px',
            cursor: 'pointer',
            color: '#777'
        },
        button: {
            borderRadius: '20px',
            border: '1px solid #FF4B2B',
            backgroundColor: '#FF4B2B',
            color: '#FFFFFF',
            fontSize: '12px',
            fontWeight: 'bold',
            padding: '12px 45px',
            letterSpacing: '1px',
            textTransform: 'uppercase',
            cursor: 'pointer',
            marginTop: '10px'
        },
        ghostButton: {
            backgroundColor: 'transparent',
            borderColor: '#FFFFFF'
        },
        errorMsg: {
            color: 'red',
            fontSize: '12px',
            marginBottom: '10px'
        }
    };

    return (
        <div style={styles.container}>
            {/* Sign Up Form */}
            <div style={{ ...styles.formContainer, ...styles.signUpContainer }}>
                <form style={styles.form} onSubmit={(e) => { e.preventDefault(); handleAuth(true); }}>
                    <h1>Create Account</h1>
                    <span style={{ fontSize: '12px', margin: '10px 0' }}>or use your email for registration</span>
                    {error && <div style={styles.errorMsg}>{error}</div>}
                    <input name="name" type="text" placeholder="Name" style={styles.input} onChange={handleInputChange} value={formData.name} required />
                    <input name="email" type="email" placeholder="Email" style={styles.input} onChange={handleInputChange} value={formData.email} required />
                    <div style={styles.inputWrapper}>
                        <input name="password" type={showPassword ? "text" : "password"} placeholder="Password" style={styles.input} onChange={handleInputChange} value={formData.password} required />
                        <div style={styles.eyeIcon} onClick={() => setShowPassword(!showPassword)}>
                            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                        </div>
                    </div>
                    <button style={styles.button}>Sign Up</button>
                </form>
            </div>

            {/* Sign In Form */}
            <div style={{ ...styles.formContainer, ...styles.signInContainer }}>
                <form style={styles.form} onSubmit={(e) => { e.preventDefault(); handleAuth(false); }}>
                    <h1>Sign in</h1>
                    <span style={{ fontSize: '12px', margin: '10px 0' }}>or use your account</span>
                    {error && <div style={styles.errorMsg}>{error}</div>}
                    <input name="email" type="email" placeholder="Email" style={styles.input} onChange={handleInputChange} value={formData.email} required />
                    <div style={styles.inputWrapper}>
                        <input name="password" type={showPassword ? "text" : "password"} placeholder="Password" style={styles.input} onChange={handleInputChange} value={formData.password} required />
                        <div style={styles.eyeIcon} onClick={() => setShowPassword(!showPassword)}>
                            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                        </div>
                    </div>
                    <a href="#" style={{ color: '#333', fontSize: '14px', margin: '15px 0', textDecoration: 'none' }}>Forgot your password?</a>
                    <button style={styles.button}>Sign In</button>
                </form>
            </div>

            {/* Overlay */}
            <div style={styles.overlayContainer}>
                <div style={styles.overlay}>
                    <div style={{ ...styles.overlayPanel, transform: isRightPanelActive ? 'translateX(0)' : 'translateX(-20%)', left: 0 }}>
                        <h1>Welcome Back!</h1>
                        <p style={styles.p}>To keep connected with us please login with your personal info</p>
                        <button style={{ ...styles.button, ...styles.ghostButton }} onClick={handleSignInClick}>Sign In</button>
                    </div>
                    <div style={{ ...styles.overlayPanel, transform: isRightPanelActive ? 'translateX(20%)' : 'translateX(0)', right: 0 }}>
                        <h1>Hello, Friend!</h1>
                        <p style={styles.p}>Enter your personal details and start journey with us</p>
                        <button style={{ ...styles.button, ...styles.ghostButton }} onClick={handleSignUpClick}>Sign Up</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SlidingAuthForm;