import axios from 'axios'
import React, { useState } from 'react'

function Profile() {
    const [userData, setUserData] = useState();
    const getProfileData = () => {
        const token = JSON.parse(localStorage.getItem("token"));
        const header = {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
        axios.get("https://api.escuelajs.co/api/v1/auth/profile", header)
            .then((res) => {
                setUserData(res.data);
                console.log("Profile data", res);
            })
            .catch((err) => {
                alert("You are not loged in")
                console.log("Error", err);

            })
    }

    const handleLogout = () => {
        setUserData();
        localStorage.removeItem("token");
        alert("Logout success");
    }
    return (
        <div>
            {/* <div>This is Profile page</div> */}
            <button className='bg-blue-600 text-white px-3 py-1' onClick={getProfileData}>Get Profile</button>
            <button className='bg-red-500 text-white px-4 py-1' onClick={handleLogout}>Logout</button>
            {
                userData &&
                <div>
                    <p>Name : {userData?.name || "NA"}</p>
                    <p>Email : {userData?.email || "NA"}</p>
                    <p>Role : {userData?.role || "NA"}</p>
                    <img className='rounded-full' src={userData?.avatar} alt='avatar' />
                </div>
            }

        </div>
    )
}

export default Profile