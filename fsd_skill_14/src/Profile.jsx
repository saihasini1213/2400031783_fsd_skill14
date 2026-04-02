function Profile() {

    const user = JSON.parse(localStorage.getItem("loggedUser"));

    if (!user) {
        return <h2>Please Login</h2>;
    }

    return (
        <>
            <h2>Profile</h2>
            <p>Username: {user.username}</p>
            <p>Email: {user.email}</p>
        </>
    );
}

export default Profile;