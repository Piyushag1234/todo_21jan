import * as React from 'react';
import * as ReactDOM from 'react-dom';

import App from './App';
console.log(`APP Version : ${process.env.APP_VERSION}`);

ReactDOM.render(<App />, document.getElementById('root'));
