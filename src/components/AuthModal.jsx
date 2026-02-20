import React, { useState, useEffect } from 'react';
import { FaTimes, FaGoogle, FaFacebook, FaEye, FaEyeSlash } from 'react-icons/fa';
import { MdEmail, MdLock, MdPerson } from 'react-icons/md';
import './AuthModal.css';

const AuthModal = ({ isOpen, onClose, initialMode = 'signin' }) => {
    const [mode, setMode] = useState(initialMode); // 'signin' | 'signup'
    const [showPassword, setShowPassword] = useState(false);
    const [formData, setFormData] = useState({ name: '', email: '', password: '' });

    useEffect(() => {
        setMode(initialMode);
    }, [initialMode]);

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => { document.body.style.overflow = ''; };
    }, [isOpen]);

    if (!isOpen) return null;

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // placeholder – wire up real auth here
        console.log(mode, formData);
        onClose();
    };

    const switchMode = (newMode) => {
        setMode(newMode);
        setFormData({ name: '', email: '', password: '' });
        setShowPassword(false);
    };

    return (
        <div className="auth-overlay" onClick={onClose}>
            <div className="auth-modal" onClick={(e) => e.stopPropagation()}>
                {/* Close button */}
                <button className="auth-close" onClick={onClose} aria-label="Close">
                    <FaTimes />
                </button>

                {/* Branding */}
                <div className="auth-brand">
                    <img
                        src="https://i.ibb.co/0pvhdXnX/Gemini-Generated-Image-wmr37qwmr37qwmr3-removebg-preview.png"
                        alt="OnRide"
                        className="auth-brand-logo"
                    />
                    <span className="auth-brand-name">OnRide</span>
                </div>

                {/* Tabs */}
                <div className="auth-tabs">
                    <button
                        className={`auth-tab ${mode === 'signin' ? 'active' : ''}`}
                        onClick={() => switchMode('signin')}
                    >
                        Sign In
                    </button>
                    <button
                        className={`auth-tab ${mode === 'signup' ? 'active' : ''}`}
                        onClick={() => switchMode('signup')}
                    >
                        Sign Up
                    </button>
                </div>

                {/* Title */}
                <h2 className="auth-title">
                    {mode === 'signin' ? 'Welcome back, rider!' : 'Join the OnRide family'}
                </h2>
                <p className="auth-subtitle">
                    {mode === 'signin'
                        ? 'Sign in to access your rides and gear.'
                        : 'Create your account and start riding smarter.'}
                </p>

                {/* Social login */}
                <div className="auth-social">
                    <button className="social-btn google">
                        <FaGoogle /> Continue with Google
                    </button>
                    <button className="social-btn facebook">
                        <FaFacebook /> Continue with Facebook
                    </button>
                </div>

                <div className="auth-divider"><span>or</span></div>

                {/* Form */}
                <form className="auth-form" onSubmit={handleSubmit}>
                    {mode === 'signup' && (
                        <div className="auth-input-group">
                            <MdPerson className="input-icon" />
                            <input
                                type="text"
                                name="name"
                                placeholder="Full Name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    )}

                    <div className="auth-input-group">
                        <MdEmail className="input-icon" />
                        <input
                            type="email"
                            name="email"
                            placeholder="Email address"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="auth-input-group">
                        <MdLock className="input-icon" />
                        <input
                            type={showPassword ? 'text' : 'password'}
                            name="password"
                            placeholder="Password"
                            value={formData.password}
                            onChange={handleChange}
                            required
                        />
                        <button
                            type="button"
                            className="toggle-password"
                            onClick={() => setShowPassword(!showPassword)}
                            aria-label="Toggle password"
                        >
                            {showPassword ? <FaEyeSlash /> : <FaEye />}
                        </button>
                    </div>

                    {mode === 'signin' && (
                        <div className="auth-forgot">
                            <a href="#forgot">Forgot password?</a>
                        </div>
                    )}

                    <button type="submit" className="auth-submit">
                        {mode === 'signin' ? 'Sign In' : 'Create Account'}
                    </button>
                </form>

                {/* Switch mode */}
                <p className="auth-switch">
                    {mode === 'signin' ? "Don't have an account? " : 'Already have an account? '}
                    <button
                        className="auth-switch-btn"
                        onClick={() => switchMode(mode === 'signin' ? 'signup' : 'signin')}
                    >
                        {mode === 'signin' ? 'Sign Up' : 'Sign In'}
                    </button>
                </p>

                {/* Do it later – only shown when opened as welcome popup */}
                {onClose && (
                    <button className="auth-later" onClick={onClose}>
                        Do it later →
                    </button>
                )}
            </div>
        </div>
    );
};

export default AuthModal;
