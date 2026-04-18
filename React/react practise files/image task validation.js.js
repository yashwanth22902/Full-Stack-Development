import ReactDom from 'react-dom/client'
import './style.css'
const pic="https://th.bing.com/th?id=OIP.We7-GqZz2RVrQMHmPs3ZCQHaHa&w=250&h=250&c=8&rs=1&qlt=90&o=6&pid=3.1&rm=2"
const pic1="https://th.bing.com/th?id=OIP.sLsh9gM_uVSV7iFC5P9w0AHaH5&w=242&h=258&c=8&rs=1&qlt=90&o=6&pid=3.1&rm=2"
var uid=prompt('enter user id')
var pwd=prompt('enter user password')
let result
if(uid=="yash" && pwd=="1234"){
      result=pic
}
else{
    result=pic1
}
const root = ReactDom.createRoot(document.getElementById('root'));
root.render(
    <>
   <img src={result} alt=''/>
    </>
);