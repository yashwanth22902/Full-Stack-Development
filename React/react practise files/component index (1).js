import ReactDom from 'react-dom/client'
import './style.css'
import '../node_modules/bootstrap/dist/css/bootstrap.css'
import Demo from './Demo';
import Demo1  from './Demo1';
import  Demo2  from './Demo2';
const root=ReactDom.createRoot(document.getElementById('root'));
root.render(
  <>
   <Demo/>
   <Demo1/>
   <Demo2/>
  </>
);