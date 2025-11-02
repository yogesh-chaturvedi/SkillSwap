import axios from "axios";
import { createContext, useEffect, useState } from "react";

export const AuthContext = createContext();

const AuthContextProvider = (props) => {

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true)

    async function getUser() {
        try {
            const resposne = await axios({
                method: 'get',
                url: `${import.meta.env.VITE_URL}/auth/fetchUsers`,
                withCredentials: true
            })
            const { message, success, User } = resposne.data;
            if (success) {
                console.log(message);
                setUser(User);
                setLoading(false);
            }
        }
        catch (error) {
            console.error("error", error);
        }
        finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        getUser()
    }, [])


    const value = { getUser, user, setUser, loading, setLoading }

    return (
        <AuthContext.Provider value={value}>
            {props.children}
        </AuthContext.Provider>
    )
}

export default AuthContextProvider