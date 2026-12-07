import u1 from "../assets/images/u1.jfif";
import u2 from "../assets/images/u2.png";
import u3 from "../assets/images/u3.png";
import u4 from "../assets/images/u4.png";
import u5 from "../assets/images/u5.png"
import Navbar from "../components/Navbar";
import '../pages/Users.css'


const Users = () => {

    const users = [
        {image:u1,id:101,uname:"Priya S", age:"30",email:"priya@gmail.com"},
        {image:u2,id:102,uname:"Riya T", age:"28",email:"riya@gmail.com"},
        {image:u3,id:103,uname:"Jasmine J", age:"35",email:"jas@gmail.com"},
        {image:u4,id:104,uname:"Rahul S", age:"35",email:"rahul@gmail.com"},
        {image:u5,id:105,uname:"Geet M", age:"32",email:"geet@gmail.com"}
    ];

    const renderTable = () =>
    (
        <div className="table-container">
            <table className="data-table">
                <thead>
                    <tr>
                        <th>User Photo</th>
                         <th>User ID</th>
                        <th>User Name</th>
                        <th>User Age</th>
                        <th>User Email</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map(user =>(

                        <tr key={user.id}>
                            <td>
                                <img src={user.image} style={{width:'50px', height:'50px', borderRadius:'50%'}}/>
                            </td>
                            <td>{user.id}</td>
                            <td>{user.uname}</td>
                            <td>{user.age}</td>
                            <td>{user.email}</td>
                        </tr>
                    ))}
                </tbody>

            </table>

        </div>
    );
    return(
        <>
        <Navbar />
        <h2>Array of Objects</h2>
        <h3>User Table Reneder here!!</h3>
        {renderTable()}
        </>
    )



}
export default Users;