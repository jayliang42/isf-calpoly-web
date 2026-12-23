import React from 'react';
import ReactDOM from 'react-dom';
// Library styles load first so that index.scss can override them.
import 'bootstrap/dist/css/bootstrap.min.css';
import 'mouse-follower/dist/mouse-follower.min.css';
import './Fonts/catamaran/styles.css';
import './index.scss';
import App from './App';
import MouseFollower from 'mouse-follower';
import gsap from 'gsap';

// The custom cursor only makes sense with a mouse.
if (window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) {
  MouseFollower.registerGSAP(gsap);
  new MouseFollower();
}

ReactDOM.render(
  <React.Fragment>
    <App />
  </React.Fragment>,
  document.getElementById('root')
);
