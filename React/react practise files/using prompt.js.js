import ReactDom from 'react-dom/client'
var course=prompt('enter your course')
var num1=prompt('enter a number')
var num2=prompt("enetr a number")
const root=ReactDom.createRoot(document.getElementById('root'));
root.render(
    <>
    <h2>Welcome to{course} course</h2>
    <h1>Total of {num1} and {num2} is={num1*num2}</h1>
    </>
);