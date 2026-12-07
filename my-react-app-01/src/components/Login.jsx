import './Login.css'

function Login() {
    return (
        <>
            <h3 style={{
                color: 'green',
                fontFamily: 'ui-sans-serif'
            }}>
                🏠 Login page
            </h3>

            <div id="login-container">

                Username :
                <input
                    type="text"
                    placeholder="Enter username"
                />

                <br />
                <br />

                password :
                <input
                    type="password"
                    placeholder="Enter Password"
                />

                <br />
                <br />

                <button className="btn btn-primary">
                    Login
                </button>

            </div>
        </>
    );
}

export default Login;