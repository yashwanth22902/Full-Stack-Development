import ReactDom from 'react-dom/client'
let obj={
    f_name:'Yaswanth Reddy',
    l_name:'Ramireddy',
    age:24,
    place:'RamireddyPalli'
}
const root=ReactDom.createRoot(document.getElementById('root'));
root.render(
    <>
    {console.log(obj)}
    <br/>
    {obj.l_name}
    <br/>
    {obj.age}
    <br/>
    {obj.place}
    <br/>
    </>
);