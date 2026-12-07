


function SingleUserComponent({ user, onDelete }) {

  return (
    <tr>
      <td>{user.id}</td>
      <td>{user.name}</td>
      <td>{user.email}</td>
      <td>{user.phone}</td>
      <td>{user.address}</td>

      <td>
        <button
          onClick={() => onDelete(user.id)}
          className="delete-btn"
        >
          Delete
        </button>
      </td>
    </tr>
  );
}

export default SingleUserComponent;
