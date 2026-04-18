import ReactDom from 'react-dom/client'
let uid=prompt('enetr your uid')
let pwd=prompt('enetr your pwd')
let result
let a
if(uid=='Mouritech'&&pwd=='1234'){
   result="Authorised User✅"
}
else{
    a="UnAuhtorised User❌"
}
const root = ReactDom.createRoot(document.getElementById('root'));
root.render(
    <>
    <h1 style={{color:'green'}}> {result}</h1>
    <h1 style={{color:'red'}}>{a}</h1>
    </>
);