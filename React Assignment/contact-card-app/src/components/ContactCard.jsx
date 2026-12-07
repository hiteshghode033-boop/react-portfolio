

import "./ContactCard.css";

function ContactCard(props) {
  return (
    <div className="contact-card">

      <h2>{props.name}</h2>

      <p>
        <strong>Email:</strong> {props.email}
      </p>

      <p>
        <strong>Phone:</strong> {props.phone}
      </p>

      <p>
        <strong>Address:</strong> {props.address}
      </p>

    </div>
  );
}

export default ContactCard;
