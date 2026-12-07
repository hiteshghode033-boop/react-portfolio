import { useRef } from "react";

const UncontrolledForm = () => {
    const sname_ref = useRef();
    const semail_ref = useRef();

    const handleSubmit = () =>{
        alert("Welcome Student : "+sname_ref.current.value);
        document.writeln("Welcome Student : "+sname_ref.current.value)
    }
    return(   
        <>
        <form onSubmit={handleSubmit}>
            <h3>Registration Form</h3>
            Student Name : <input type="text" ref={sname_ref}></input>
            Student Email : <input type="email" ref={semail_ref}/>
            <button type="submit">Submit</button>
        </form>
        
        </>
    )

}
export default UncontrolledForm;