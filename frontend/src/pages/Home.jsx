import React, { useContext } from 'react'
import Navbar from '../Components/Navbar'
import { AuthContext } from '../Context/AuthContext'

const Home = () => {

    const { user } = useContext(AuthContext);
    console.log(user);
    return (
        <div>
            <Navbar />

        </div>
    )
}

export default Home
