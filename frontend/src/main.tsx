// This is the main entry point for the React application.
import React from 'react'; // Import the React library.
import ReactDOM from 'react-dom/client'; // Import the ReactDOM library for rendering components in the DOM.
import App from './App';
import './index.css'; // Import global styles.

// Get the root DOM element where our app will be mounted.
// The '!' is a non-null assertion operator, telling TypeScript that we're certain this element exists.
const rootElement = document.getElementById('root')!;

// Create a React root for the DOM element and render the App component into it.
// React.StrictMode is a tool for highlighting potential problems in an application. It helps by activating additional checks and warnings for its descendants.
ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
