
import axios from 'axios'; 
import { useNavigate } from "react-router";

function checkUser() {
     axios.get('http://localhost:8080/user/auth/Matthew/', { withCredentials: true }) .then(res => { console.log(res.data); }) .catch(err => { console.error(err); });
}

function LoginPage() {
  const navigate = useNavigate();
  function loginUser(email: string, password: string):string {
     let returnValue = "";
     axios.post('http://localhost:8080/user/auth/login', {
     email, password
   },{ withCredentials: true })
   .then(res => {
       console.log(res.data);
       returnValue = "loggedIn"
       navigate("/");
    }).catch(err => {
       console.error(err); 
       returnValue = "loginFailed"
       navigate("/login");
    });
    return returnValue;
  }

  function registerUser(username: string, email: string, password: string):void {
   axios.post("http://localhost:8080/user/auth/register", {
     username, password, email
   },{ withCredentials: true })
   .then(res => {
       console.log(res.data);
       navigate("/");
    }).catch(err => {
       console.error(err); 
       navigate("/login");
    });
  }

  return <>
      <h1 onClick={() => registerUser("Matthew", "fake@email.com", "password")}>Create User</h1>
      <h1 onClick={() => loginUser("fake@email.com", "password")}>loginUser</h1>
      <h1 onClick={() => checkUser()}>check user</h1>

    </>
}

export default LoginPage