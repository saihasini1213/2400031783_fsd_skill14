import React, { useState, useEffect } from 'react'
import { useNavigate } from "react-router-dom";

function Home() {
    const nav = useNavigate();

    const user = JSON.parse(localStorage.getItem("loggedUser"));

    if (!user) {
        nav("/");
    }

    return (
        <>
            <h2>Home Page</h2>

            <p>Welcome {user.username}</p>

            <button onClick={() => nav("/profile")}>Profile</button>

            <button onClick={() => {
                localStorage.removeItem("loggedUser");
                nav("/");
            }}>
                Logout
            </button>
        </>
    );
}

export default Home;