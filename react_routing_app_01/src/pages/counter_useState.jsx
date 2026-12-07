import { useState } from "react";

const Counter = () => {
    const [counter, setCounter] = useState(110);

    function increment() {
        setCounter(counter + 1);
    }

    function decrement() {
        setCounter(counter - 1);
    }

    return (
        <>
            <div className="container text-center mt-4">

                <h2>Counter using useState</h2>

                <button
                    className="btn btn-danger"
                    onClick={increment}
                >
                    + Increment
                </button>

                <h3 className="my-3">{counter}</h3>

                <button
                    className="btn btn-danger"
                    onClick={decrement}
                >
                    - Decrement
                </button>

            </div>
        </>
    );
};

export default Counter;