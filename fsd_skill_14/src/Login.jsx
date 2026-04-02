import { useState } from 'react';
import { useNavigate } from "react-router-dom";

function Login() {
    const [user, setUser] = useState({
        username: "",
        password: ""
    });

    const nav = useNavigate();

    const handleUser = (e) => {
        setUser({ ...user, [e.target.name]: e.target.value });
    }

    const handleSubmit = (e) => {
        e.preventDefault();

        const savedData = localStorage.getItem("userdata");

        if (savedData) {
            const parsedData = JSON.parse(savedData);

            const foundUser = parsedData.find(
                u => u.username === user.username && u.password === user.password
            );

            if (foundUser) {
                alert("Login successful");

                // ✅ STORE SESSION
                localStorage.setItem("loggedUser", JSON.stringify(foundUser));

                // ✅ REDIRECT
                nav("/home");

            } else {
                alert("Invalid username or password");
            }
        } else {
            alert("No users registered");
        }
    }

    return (
        <>
            <h2>Login</h2>
            <form onSubmit={handleSubmit}>
                <input name="username" placeholder='Username' onChange={handleUser} />
                <br/>
                <input name="password" type="password" placeholder='Password' onChange={handleUser}/>
                <br/>
                <button type='submit'>Login</button>
            </form>
        </>
    )
}

export default Login;