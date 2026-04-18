import ReactDom from 'react-dom/client'
var obj=new Date()
var day=obj.getDay()
var month=obj.getMonth()+1
var year=obj.getFullYear()
const root = ReactDom.createRoot(document.getElementById('root'));
root.render(
    <>
    <h1>{day}:{month}:{year}</h1>
    </>
);