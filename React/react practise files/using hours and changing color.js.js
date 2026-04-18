import ReactDom from 'react-dom/client'
let obj=new Date()
let hours=obj.getHours()
let result
let clr={}
if(hours<12){
     result="good morning"
     clr.color="orange"
}
else if(hours>=12 && hours<=17){
    result="good afternoon"
    clr.color="red"
}
else if(hours>17){
    result='good evening'
    clr.color="green"
}

const root = ReactDom.createRoot(document.getElementById('root'));
root.render(
    <>
    <h1 style={clr}>{result}</h1>
    </>
);