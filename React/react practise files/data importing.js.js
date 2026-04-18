import ReactDom from 'react-dom/client'
import course,{name,place} from './exporting data';
const root = ReactDom.createRoot(document.getElementById('root'));
root.render(
    <>
   <h1>{course}</h1>
   <h1>{name}</h1>
   <h1>{place}</h1>
    </>
);