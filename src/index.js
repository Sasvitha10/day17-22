import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
// import App from './App';
// import {CounterClock} from './useState';

// import {App} from './Page';
import {Clock} from './new';
import {Effecthook} from './useEffect';
import { Dependencyarray } from './useEffectDependency';
import { LoginValidation } from './LoginValidation';
import { LoginhookState } from './LoginhookState';
import { OnChangeevent } from './OnChangeevent';
// import App from './App';
// import App1 from './App1';
// import {Compute} from './compute';
import { Signup } from './signin';
import { Router } from './Router';
import {EcommerceRoute} from './EcommerceR';
import {Routingtest} from './Routingtest';
import { App} from './EcommerceS';
import reportWebVitals from './reportWebVitals';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App/>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
