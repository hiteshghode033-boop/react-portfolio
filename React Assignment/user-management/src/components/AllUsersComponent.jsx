
import  { useState } from "react";

import { users as usersData } from "../data/users";

import SingleUserComponent from "./SingleUserComponent";

function AllUsersComponent() {

  const [users, setUsers] = useState([]);

  // Add All Users
  const addAllUsers = () => {
    setUsers(usersData);
  };

  // Delete All Users
  const deleteAllUsers = () => {
    setUsers([]);
  };

  // Delete Single User
  const deleteUser = (id) => {
    const updatedUsers = users.filter(
      (user) => user.id !== id
    );

    setUsers(updatedUsers);
  };

  return (
    <div className="container">

      <h1>User Management</h1>

      <button
        onClick={users.length === 0 ? addAllUsers : deleteAllUsers}
        className={users.length === 0 ? "add-btn" : "delete-all-btn"}
      >
        {users.length === 0 ? "Add All Users" : "Delete All Users"}
      </button>

      {users.length > 0 && (

        <table>

          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Address</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>

            {users.map((user) => (

              <SingleUserComponent
                key={user.id}
                user={user}
                onDelete={deleteUser}
              />

            ))}

          </tbody>

        </table>

      )}

    </div>
  );
}

export default AllUsersComponent;
