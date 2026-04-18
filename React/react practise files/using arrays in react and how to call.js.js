import ReactDom from 'react-dom/client'
const students=['yaswanth','chaitu','subbu','narasimha','lokesh','aswartha']
const root=ReactDom.createRoot(document.getElementById('root'));
root.render(
    <>
    {students}
    <ol>
    <li>{students[0]}</li>
    <li>{students[1]}</li>
    <li>{students[2]}</li>
    <li>{students[3]}</li>
    <li>{students[4]}</li>
    <li>{students[5]}</li>
    </ol>
    </>
);