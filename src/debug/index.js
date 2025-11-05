import React from 'react';
import ReactDOM from 'react-dom';
import Debug from './Debug';
import './debug.css';

// Mount the Debug component
const rootElement = document.getElementById('fair-security-debug-root');

if (rootElement) {
    ReactDOM.render(<Debug />, rootElement);
} else {
    console.error('Debug root element not found');
}
