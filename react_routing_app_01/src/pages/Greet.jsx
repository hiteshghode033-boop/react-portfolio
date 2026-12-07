//Destructuring  properties
// const Greet = ({sname}) => {
//     return(
//         <>
//             <h1>Greet from {sname}</h1>
        
//         </>
//     )
// }
const Greet = (props) => {
    return(
        <>
            <h1>Greet from {props.sname}</h1>
            <p id="result"></p>
            <button className="btn btn-success" onClick={() => document.getElementById("result").innerHTML= "Welcome"}>Click Me</button>
        
        </>
    )
}


export default Greet;