import ReactDom from 'react-dom/client'
var amount=prompt('enetr amount')
var rate=prompt('enetr rate of intrest')

const root=ReactDom.createRoot(document.getElementById('root'));
root.render(
    <>
    <table border='2px solid' align='center'>
        <tr>
            <td>Principal amount</td>
            <td>Rate of intrest</td>
            <td>intrest amount</td>
        </tr>
        <tr>
            <td>{amount}</td>
            <td>{rate}</td>
            <td>{amount*rate/100}</td>
        </tr>
    </table>
    </>
);