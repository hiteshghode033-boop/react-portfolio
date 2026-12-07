
import { useContext } from "react";
import { useForm } from "react-hook-form";
import { ATMContext } from "../context/ATMContext";

function ATM() {
  const { state, dispatch } = useContext(ATMContext);

  const {
    register,
    handleSubmit,
    reset
  } = useForm();

  const onSubmit = (data) => {

    if (data.pin !== "1234") {
      alert("Invalid PIN");
      return;
    }

    if (data.type === "Deposit") {

      dispatch({
        type: "DEPOSIT",
        amount: data.amount
      });

    } else {

      dispatch({
        type: "WITHDRAW",
        amount: data.amount
      });

    }

    reset();
  };

  return (
    <div className="container">

      <h1>🏧 ATM Machine</h1>

      <h2>Balance : ₹ {state.balance}</h2>

      <form onSubmit={handleSubmit(onSubmit)}>

        <input
          type="number"
          placeholder="Enter Amount"
          {...register("amount", {
            required: true
          })}
        />

        <br /><br />

        <input
          type="password"
          placeholder="Enter PIN"
          {...register("pin", {
            required: true
          })}
        />

        <br /><br />

        <select {...register("type")}>

          <option>Deposit</option>

          <option>Withdraw</option>

        </select>

        <br /><br />

        <button type="submit">
          Submit
        </button>

      </form>

    </div>
  );
}

export default ATM;