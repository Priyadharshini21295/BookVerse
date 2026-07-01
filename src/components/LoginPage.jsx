import axios from 'axios'
import { useContext, useEffect, useState } from "react"
import { useNavigate } from 'react-router-dom'
import { Navbar } from './Navbar'
import { MyContext } from '../App'

export const LoginPage = () => {

    const { loggedUser, setLoggedUser } = useContext(MyContext);

    const [user, setUser] = useState({
        username: "",
        password: ""
    })

    const [error, setError] = useState(false);
    const myNavi = useNavigate();

    useEffect(() => {
        if (loggedUser) {
            if (loggedUser.role === "admin")
                myNavi("/admin");
            else if (loggedUser.role === "user")
                myNavi("/user");
        }
    }, [loggedUser])

    function handleChange(e) {
        setUser({
            ...user, [e.target.name]: e.target.value
        })
    }

    async function handleLogin(e) {

        e.preventDefault();

        const res = await axios(`http://localhost:5000/users?username=${user.username}&password=${user.password}`)

        if (res.data.length > 0) {

            localStorage.setItem("user", JSON.stringify({
                username: res.data[0].username,
                role: res.data[0].role
            }))

            setLoggedUser({
                username: res.data[0].username,
                role: res.data[0].role
            })

            //    if(res.data[0].role ==='user')
            //     myNavi('/user')
            //    else if(res.data[0].role ==='admin')
            //     myNavi('/admin')
        }
        else {
            setError(true);
        }

    }



    return <>
        <Navbar />
        <div className="container">
            <h3 className="text-center">Login</h3>
            <form action="" onSubmit={handleLogin} className="container w-50 border shadow-sm py-5" style={{ maxWidth: "500px" }}>
                <div className="form-group">
                    <input type="text" name="username" onChange={handleChange} value={user.username} className="form-control" placeholder="Username" required />
                </div>
                <div className="form-group">
                    <input type="password" name="password" onChange={handleChange} value={user.password} className="form-control my-2" placeholder="Password" required />
                </div>
                {
                    error && <p className="text-danger">Username or Password is Incorrect</p>
                }
                <input type="submit" value="Login" className="btn btn-primary" />
                <input type="reset" value="Cancel" className="btn btn-warning mx-2" />
            </form>
        </div>
    </>
}