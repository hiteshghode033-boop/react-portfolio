


function Greeting() {

  const currentHour = new Date().getHours();

  let greeting;

  if (currentHour < 12) {
    greeting = "Good Morning";
  } 
  else if (currentHour <= 18) {
    greeting = "Good Afternoon";
  } 
  else {
    greeting = "Good Evening";
  }

  return (
    <div>
      <h1>{greeting}</h1>
      <p>Welcome to React Learning!</p>
      <h3>Current Hour: {currentHour}</h3>
    </div>
  );
}

export default Greeting;
