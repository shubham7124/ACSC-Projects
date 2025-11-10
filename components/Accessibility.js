"use client";

import { useState, useEffect } from 'react';

export default function Accessibility() {
  const [isOpen, setIsOpen] = useState(false);
  const [settings, setSettings] = useState({
    fontSize: 100, // percentage
    grayscale: false,
    highContrast: false,
    negativeContrast: false,
    lightBackground: false,
    linksUnderline: false,
    readableFont: false,
    focusVisible: true
  });

  // Apply settings to the document
  const applySettings = (newSettings) => {
    if (typeof document === 'undefined') return;
    
    const root = document.documentElement;
    const body = document.body;

    // Font size
    root.style.fontSize = `${newSettings.fontSize}%`;

    // Grayscale
    if (newSettings.grayscale) {
      body.classList.add('grayscale-mode');
    } else {
      body.classList.remove('grayscale-mode');
    }

    // High Contrast
    if (newSettings.highContrast) {
      body.classList.add('high-contrast-mode');
      body.classList.remove('negative-contrast-mode');
      body.classList.remove('light-background-mode');
    } else {
      body.classList.remove('high-contrast-mode');
    }

    // Negative Contrast
    if (newSettings.negativeContrast) {
      body.classList.add('negative-contrast-mode');
      body.classList.remove('high-contrast-mode');
      body.classList.remove('light-background-mode');
    } else {
      body.classList.remove('negative-contrast-mode');
    }

    // Light Background
    if (newSettings.lightBackground) {
      body.classList.add('light-background-mode');
      body.classList.remove('high-contrast-mode');
      body.classList.remove('negative-contrast-mode');
    } else {
      body.classList.remove('light-background-mode');
    }

    // Links Underline
    if (newSettings.linksUnderline) {
      body.classList.add('links-underline-mode');
    } else {
      body.classList.remove('links-underline-mode');
    }

    // Readable Font
    if (newSettings.readableFont) {
      body.classList.add('readable-font-mode');
    } else {
      body.classList.remove('readable-font-mode');
    }

    // Focus visible
    if (newSettings.focusVisible) {
      body.classList.add('enhanced-focus');
    } else {
      body.classList.remove('enhanced-focus');
    }
  };

  // Load settings from localStorage on mount
  useEffect(() => {
    if (typeof window === 'undefined') return;
    
    const savedSettings = localStorage.getItem('accessibilitySettings');
    if (savedSettings) {
      try {
        const parsed = JSON.parse(savedSettings);
        const mergedSettings = { ...settings, ...parsed };
        setSettings(mergedSettings);
        // Apply settings after a brief delay to ensure DOM is ready
        setTimeout(() => applySettings(mergedSettings), 100);
      } catch (e) {
        console.error('Error loading accessibility settings:', e);
      }
    } else {
      // Apply default settings on first load
      setTimeout(() => applySettings(settings), 100);
    }
  }, []);

  // Save settings to localStorage
  const saveSettings = (newSettings) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('accessibilitySettings', JSON.stringify(newSettings));
    }
    applySettings(newSettings);
    setSettings(newSettings);
  };

  // Update individual setting
  const updateSetting = (key, value) => {
    const newSettings = { ...settings, [key]: value };
    saveSettings(newSettings);
  };

  // Reset all settings
  const resetSettings = () => {
    const defaultSettings = {
      fontSize: 100,
      grayscale: false,
      highContrast: false,
      negativeContrast: false,
      lightBackground: false,
      linksUnderline: false,
      readableFont: false,
      focusVisible: true
    };
    saveSettings(defaultSettings);
  };

  // Increase text size
  const increaseText = () => {
    const newSize = Math.min(settings.fontSize + 10, 200);
    updateSetting('fontSize', newSize);
  };

  // Decrease text size
  const decreaseText = () => {
    const newSize = Math.max(settings.fontSize - 10, 75);
    updateSetting('fontSize', newSize);
  };

  return (
    <>
      {/* Floating Access Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="accessibility-tool-button fixed bottom-6 right-6 z-50 bg-gradient-to-r from-[#234E70] to-[#0097B2] text-white p-4 rounded-full shadow-2xl hover:from-[#FFAE50] hover:to-[#B6862C] transition-all duration-300 group flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 focus:outline-none focus:ring-4 focus:ring-[#FFAE50]/50"
        aria-label="Open Accessibility Options"
        aria-expanded={isOpen}
      >
        {/* Universal Accessibility Symbol - Disability Icon */}
        <svg 
          className={`w-7 h-7 sm:w-8 sm:h-8 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
          fill="none" 
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="2"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Universal Accessibility Symbol - Person in Circle */}
          <circle cx="12" cy="12" r="10" stroke="currentColor" fill="currentColor" opacity="0.15"/>
          {/* Head */}
          <circle cx="12" cy="9" r="2.5" fill="currentColor"/>
          {/* Body */}
          <path d="M12 11.5v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          {/* Arms */}
          <path d="M9 13.5h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          {/* Legs */}
          <path d="M10 17.5l2-2 2 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
        </svg>
      </button>

      {/* Accessibility Panel */}
      {isOpen && (
        <div 
          className="accessibility-tool-panel fixed bottom-24 right-6 z-50 bg-white rounded-2xl shadow-2xl border-2 border-[#0097B2] w-[90vw] sm:w-96 max-h-[85vh] overflow-hidden flex flex-col"
          role="dialog"
          aria-modal="true"
          aria-labelledby="accessibility-title"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-[#234E70] to-[#0097B2] text-white p-4 flex items-center justify-between flex-shrink-0">
            <div className="flex items-center space-x-2">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" stroke="currentColor" fill="currentColor" opacity="0.15"/>
                <circle cx="12" cy="9" r="2.5" fill="currentColor"/>
                <path d="M12 11.5v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                <path d="M9 13.5h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                <path d="M10 17.5l2-2 2 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
              </svg>
              <h2 id="accessibility-title" className="text-lg font-bold">Accessibility Options</h2>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white hover:text-[#FFAE50] transition-colors p-1 rounded focus:outline-none focus:ring-2 focus:ring-[#FFAE50]"
              aria-label="Close Accessibility Panel"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd"/>
              </svg>
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {/* Text Size Controls */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700 flex items-center space-x-2">
                <svg className="w-4 h-4 text-[#0097B2]" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3z"/>
                </svg>
                <span>Text Size</span>
                <span className="text-xs text-gray-500">({settings.fontSize}%)</span>
              </label>
              
              {/* Quick Increase/Decrease Buttons */}
              <div className="flex gap-2">
                <button
                  onClick={decreaseText}
                  className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-center space-x-1 focus:outline-none focus:ring-2 focus:ring-[#0097B2]"
                  aria-label="Decrease Text Size"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd"/>
                  </svg>
                  <span>Decrease Text</span>
                </button>
                <button
                  onClick={increaseText}
                  className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-center space-x-1 focus:outline-none focus:ring-2 focus:ring-[#0097B2]"
                  aria-label="Increase Text Size"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd"/>
                  </svg>
                  <span>Increase Text</span>
                </button>
              </div>

              {/* Font Size Slider */}
              <input
                type="range"
                min="75"
                max="200"
                value={settings.fontSize}
                onChange={(e) => updateSetting('fontSize', parseInt(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#0097B2]"
                aria-label="Font Size Slider"
              />
              <div className="flex justify-between text-xs text-gray-500">
                <span>75%</span>
                <span>200%</span>
              </div>
            </div>

            {/* Divider */}
            <div className="border-t border-gray-200"></div>

            {/* Grayscale */}
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
              <label className="flex items-center space-x-2 cursor-pointer flex-1">
                <svg className="w-5 h-5 text-[#0097B2]" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 010 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z" clipRule="evenodd"/>
                </svg>
                <span className="text-sm font-medium text-gray-700">Grayscale</span>
              </label>
              <button
                onClick={() => updateSetting('grayscale', !settings.grayscale)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-[#0097B2] focus:ring-offset-2 ${
                  settings.grayscale ? 'bg-[#0097B2]' : 'bg-gray-300'
                }`}
                aria-label="Toggle Grayscale"
                role="switch"
                aria-checked={settings.grayscale}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    settings.grayscale ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            {/* High Contrast */}
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
              <label className="flex items-center space-x-2 cursor-pointer flex-1">
                <svg className="w-5 h-5 text-[#0097B2]" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M3 4a1 1 0 011-1h3a1 1 0 011 1v3a1 1 0 01-1 1H4a1 1 0 01-1-1V4zm2 2V5h1v1H5zM3 13a1 1 0 011-1h3a1 1 0 011 1v3a1 1 0 01-1 1H4a1 1 0 01-1-1v-3zm2 2v-1h1v1H5zM13 3a1 1 0 00-1 1v3a1 1 0 001 1h3a1 1 0 001-1V4a1 1 0 00-1-1h-3zm1 2v1h1V5h-1z" clipRule="evenodd"/>
                  <path d="M11 4a1 1 0 10-2 0v1a1 1 0 002 0V4zM10 7a1 1 0 011 1v1h2a1 1 0 110 2h-3a1 1 0 01-1-1V8a1 1 0 011-1zM16 9a1 1 0 100 2 1 1 0 000-2zM9 13a1 1 0 011-1h1a1 1 0 110 2v2a1 1 0 11-2 0v-3zM7 11a1 1 0 100-2H4a1 1 0 100 2h3zM17 13a1 1 0 01-1 1h-2a1 1 0 110-2h2a1 1 0 011 1zM16 17a1 1 0 100-2h-3a1 1 0 100 2h3z"/>
                </svg>
                <span className="text-sm font-medium text-gray-700">High Contrast</span>
              </label>
              <button
                onClick={() => {
                  updateSetting('highContrast', !settings.highContrast);
                  if (!settings.highContrast) {
                    updateSetting('negativeContrast', false);
                    updateSetting('lightBackground', false);
                  }
                }}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-[#0097B2] focus:ring-offset-2 ${
                  settings.highContrast ? 'bg-[#0097B2]' : 'bg-gray-300'
                }`}
                aria-label="Toggle High Contrast"
                role="switch"
                aria-checked={settings.highContrast}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    settings.highContrast ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            {/* Negative Contrast */}
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
              <label className="flex items-center space-x-2 cursor-pointer flex-1">
                <svg className="w-5 h-5 text-[#0097B2]" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 010 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z" clipRule="evenodd"/>
                </svg>
                <span className="text-sm font-medium text-gray-700">Negative Contrast</span>
              </label>
              <button
                onClick={() => {
                  updateSetting('negativeContrast', !settings.negativeContrast);
                  if (!settings.negativeContrast) {
                    updateSetting('highContrast', false);
                    updateSetting('lightBackground', false);
                  }
                }}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-[#0097B2] focus:ring-offset-2 ${
                  settings.negativeContrast ? 'bg-[#0097B2]' : 'bg-gray-300'
                }`}
                aria-label="Toggle Negative Contrast"
                role="switch"
                aria-checked={settings.negativeContrast}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    settings.negativeContrast ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            {/* Light Background */}
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
              <label className="flex items-center space-x-2 cursor-pointer flex-1">
                <svg className="w-5 h-5 text-[#0097B2]" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd"/>
                </svg>
                <span className="text-sm font-medium text-gray-700">Light Background</span>
              </label>
              <button
                onClick={() => {
                  updateSetting('lightBackground', !settings.lightBackground);
                  if (!settings.lightBackground) {
                    updateSetting('highContrast', false);
                    updateSetting('negativeContrast', false);
                  }
                }}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-[#0097B2] focus:ring-offset-2 ${
                  settings.lightBackground ? 'bg-[#0097B2]' : 'bg-gray-300'
                }`}
                aria-label="Toggle Light Background"
                role="switch"
                aria-checked={settings.lightBackground}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    settings.lightBackground ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            {/* Links Underline */}
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
              <label className="flex items-center space-x-2 cursor-pointer flex-1">
                <svg className="w-5 h-5 text-[#0097B2]" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M11 3a1 1 0 100 2h2.586l-6.293 6.293a1 1 0 101.414 1.414L15 6.414V9a1 1 0 102 0V4a1 1 0 00-1-1h-5z"/>
                  <path d="M5 5a2 2 0 00-2 2v8a2 2 0 002 2h8a2 2 0 002-2v-3a1 1 0 10-2 0v3H5V7h3a1 1 0 000-2H5z"/>
                </svg>
                <span className="text-sm font-medium text-gray-700">Links Underline</span>
              </label>
              <button
                onClick={() => updateSetting('linksUnderline', !settings.linksUnderline)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-[#0097B2] focus:ring-offset-2 ${
                  settings.linksUnderline ? 'bg-[#0097B2]' : 'bg-gray-300'
                }`}
                aria-label="Toggle Links Underline"
                role="switch"
                aria-checked={settings.linksUnderline}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    settings.linksUnderline ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            {/* Readable Font */}
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
              <label className="flex items-center space-x-2 cursor-pointer flex-1">
                <svg className="w-5 h-5 text-[#0097B2]" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" clipRule="evenodd"/>
                </svg>
                <span className="text-sm font-medium text-gray-700">Readable Font</span>
              </label>
              <button
                onClick={() => updateSetting('readableFont', !settings.readableFont)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-[#0097B2] focus:ring-offset-2 ${
                  settings.readableFont ? 'bg-[#0097B2]' : 'bg-gray-300'
                }`}
                aria-label="Toggle Readable Font"
                role="switch"
                aria-checked={settings.readableFont}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    settings.readableFont ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            {/* Enhanced Focus */}
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
              <label className="flex items-center space-x-2 cursor-pointer flex-1">
                <svg className="w-5 h-5 text-[#0097B2]" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V7z" clipRule="evenodd"/>
                </svg>
                <span className="text-sm font-medium text-gray-700">Enhanced Focus Indicators</span>
              </label>
              <button
                onClick={() => updateSetting('focusVisible', !settings.focusVisible)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-[#0097B2] focus:ring-offset-2 ${
                  settings.focusVisible ? 'bg-[#0097B2]' : 'bg-gray-300'
                }`}
                aria-label="Toggle Enhanced Focus Indicators"
                role="switch"
                aria-checked={settings.focusVisible}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    settings.focusVisible ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            {/* Divider */}
            <div className="border-t border-gray-200"></div>

            {/* Reset Button */}
            <button
              onClick={resetSettings}
              className="w-full bg-gray-200 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-300 transition-colors flex items-center justify-center space-x-2 focus:outline-none focus:ring-2 focus:ring-gray-400"
              aria-label="Reset all accessibility settings"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 010 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z" clipRule="evenodd"/>
              </svg>
              <span>Reset All Settings</span>
            </button>
          </div>

          {/* Footer Info */}
          <div className="bg-gray-50 p-3 text-xs text-gray-600 border-t border-gray-200 flex-shrink-0">
            <p className="text-center">
              Your accessibility preferences are saved automatically.
            </p>
          </div>
        </div>
      )}

      {/* Global Styles for Accessibility Features */}
      <style jsx global>{`
        /* Ensure accessibility tool is always on top and visible */
        .accessibility-tool-button {
          z-index: 9999 !important;
          position: fixed !important;
        }
        .accessibility-tool-panel {
          z-index: 9998 !important;
          position: fixed !important;
        }

        /* Grayscale Mode - Applied to body but exclude accessibility tool */
        .grayscale-mode {
          filter: grayscale(100%) !important;
        }
        /* Exclude accessibility tool from grayscale - Always visible */
        .grayscale-mode .accessibility-tool-button,
        .grayscale-mode .accessibility-tool-button *,
        .grayscale-mode .accessibility-tool-panel,
        .grayscale-mode .accessibility-tool-panel * {
          filter: grayscale(0%) !important;
        }

        /* High Contrast Mode */
        .high-contrast-mode {
          background: #000000 !important;
          color: #FFFFFF !important;
        }
        .high-contrast-mode * {
          background: #000000 !important;
          color: #FFFFFF !important;
          border-color: #FFFFFF !important;
        }
        .high-contrast-mode a {
          color: #FFFF00 !important;
          text-decoration: underline !important;
        }
        .high-contrast-mode button {
          background: #FFFFFF !important;
          color: #000000 !important;
          border: 2px solid #FFFFFF !important;
        }

        /* Negative Contrast Mode */
        .negative-contrast-mode {
          background: #FFFFFF !important;
          color: #000000 !important;
          filter: invert(1) hue-rotate(180deg) !important;
        }
        .negative-contrast-mode img,
        .negative-contrast-mode video,
        .negative-contrast-mode iframe {
          filter: invert(1) hue-rotate(180deg) !important;
        }
        /* Exclude accessibility tool from negative contrast - Ensure visibility */
        /* Note: Filters compose, so we ensure the tool has distinct styling */
        .negative-contrast-mode .accessibility-tool-button {
          border: 3px solid #FFAE50 !important;
          box-shadow: 0 0 10px rgba(255, 174, 80, 0.8) !important;
        }
        .negative-contrast-mode .accessibility-tool-panel {
          border: 3px solid #0097B2 !important;
          box-shadow: 0 0 15px rgba(0, 151, 178, 0.8) !important;
        }

        /* Light Background Mode */
        .light-background-mode {
          background: #FFFFFF !important;
          color: #000000 !important;
        }
        .light-background-mode * {
          background: #FFFFFF !important;
          color: #000000 !important;
        }
        .light-background-mode a {
          color: #0066CC !important;
        }

        /* Links Underline Mode */
        .links-underline-mode a {
          text-decoration: underline !important;
          text-decoration-thickness: 2px !important;
          text-underline-offset: 2px !important;
        }

        /* Readable Font Mode */
        .readable-font-mode {
          font-family: Arial, Helvetica, sans-serif !important;
        }
        .readable-font-mode * {
          font-family: Arial, Helvetica, sans-serif !important;
        }

        /* Enhanced Focus */
        .enhanced-focus *:focus {
          outline: 3px solid #0097B2 !important;
          outline-offset: 2px !important;
          box-shadow: 0 0 0 4px rgba(0, 151, 178, 0.3) !important;
        }
      `}</style>
    </>
  );
}
