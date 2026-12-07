

import { personsData } from "../data/personsData";

import calculateAge from "../utiles/calculateAge";

function PersonDetails() {

  return (
    <div className="container">

      <h1>Person Details</h1>

      {personsData.map((person, index) => (

        <div className="person-card" key={index}>

          <h2>{person.name}</h2>

          <p>
            <strong>Date of Birth:</strong>
            {person.dateOfBirth}
          </p>

          <p>
            <strong>Age:</strong>
            {calculateAge(person.dateOfBirth)} Years
          </p>

        </div>

      ))}

    </div>
  );
}

export default PersonDetails;