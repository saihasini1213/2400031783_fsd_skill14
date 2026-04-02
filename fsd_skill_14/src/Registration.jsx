import { useState } from 'react';
import { useNavigate } from "react-router-dom";

function Registration() {

    const [userdata, setUserdata] = useState({
        username: "",
        email: "",
        password: ""
    });

    const nav = useNavigate();

    const handleData = (e) => {
        setUserdata({ ...userdata, [e.target.name]: e.target.value });
    }

    const handleUser = (e) => {
        e.preventDefault();

        const savedData = localStorage.getItem("userdata");

        if (savedData) {
            const parsedData = JSON.parse(savedData);
            parsedData.push(userdata);
            localStorage.setItem("userdata", JSON.stringify(parsedData));
        } else {
            localStorage.setItem("userdata", JSON.stringify([userdata]));
        }

        alert("Registered Successfully");

        // ✅ REDIRECT TO LOGIN
        nav("/");
    }

    return (
        <>
            <h2>Registration</h2>
            <form onSubmit={handleUser}>
                <input name="username" placeholder='Username' onChange={handleData} />
                <br/>
                <input name="email" placeholder='Email' onChange={handleData} />
                <br/>
                <input name="password" type="password" placeholder='Password' onChange={handleData} />
                <br/>
                <button type='submit'>Register</button>
            </form>
        </>
    )
}

export default Registration;