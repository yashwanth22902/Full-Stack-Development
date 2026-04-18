import ReactDom from 'react-dom/client'
let marks=prompt('enetr your marks')
let result
if(marks<35){
   result="Failed"
}
else{
    result="Passed"
}
const root = ReactDom.createRoot(document.getElementById('root'));
root.render(
    <>
     {result}
    </>
);