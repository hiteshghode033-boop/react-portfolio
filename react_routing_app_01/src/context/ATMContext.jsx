/* eslint-disable react-refresh/only-export-components */
import { createContext, useReducer } from "react";

export const ATMContext = createContext();

const initialState = {
  balance: 1000,
};

function atmReducer(state, action) {
  switch (action.type) {
    case "DEPOSIT":
      return {
        ...state,
        balance: state.balance + Number(action.amount),
      };

    case "WITHDRAW":
      if (state.balance >= Number(action.amount)) {
        return {
          ...state,
          balance: state.balance - Number(action.amount),
        };
      } else {
        alert("Insufficient Balance");
        return state;
      }

    default:
      return state;
  }
}

export function ATMProvider({ children }) {
  const [state, dispatch] = useReducer(atmReducer, initialState);

  return (
    <ATMContext.Provider value={{ state, dispatch }}>
      {children}
    </ATMContext.Provider>
  );
}