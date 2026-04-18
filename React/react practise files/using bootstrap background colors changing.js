import ReactDom from 'react-dom/client'
import '../node_modules/bootstrap/dist/css/bootstrap.css'
var x=prompt('Enter a color')
var clr=
  ['bg-danger','bg-success','bg-dark','bg-warning']
var result
if(x=='red'){
  result=clr[0]
}
else if(x=='green'){
  result=clr[1]
}
else if(x=='black'){
  result=clr[2]
}
else if(x=='orange'){
  result=clr[3]
}
const root = ReactDom.createRoot(document.getElementById('root'));
root.render(
  <>
    <h1 className={result}>BOOTSTRAP</h1>
  </>
);