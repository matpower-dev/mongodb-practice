import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
//import { BrowserRouter } from "react-router";
import axios from 'axios'; 
import { Navigate, useNavigate, Link } from "react-router";
import { useQuery} from "@tanstack/react-query";

  function handleClick() {
     console.log("aaa")
     axios.get('http://localhost:8080/') .then(res => { console.log(res.data); }) .catch(err => { console.error(err); });
  }

  function createEntry(stringId: string) {
     axios.get('http://localhost:8080/test/'+stringId) .then(res => { console.log(res.data); }) .catch(err => { console.error(err); });
  }

  function getData() {
     axios.get('http://localhost:8080/test/') .then(res => { console.log(res.data); }) .catch(err => { console.error(err); });
  }

  function checkUser() {
     axios.get('http://localhost:8080/user/auth/Matthew/', { withCredentials: true }) .then(res => { console.log(res.data); }) .catch(err => { console.error(err); });
  }

/*
function LoginPage() {
  return <>
      <h1 onClick={() => registerUser("Matthew", "fake@email.com", "password")}>Create User</h1>
      <h1 onClick={() => loginUser("fake@email.com", "password")}>loginUser</h1>
      <h1 onClick={() => checkUser()}>check user</h1>

    </>
}*/

function App() {
  const [count, setCount] = useState(0)
  const navigate = useNavigate();

  function logoutUser() {
     axios.post('http://localhost:8080/user/auth/logout', {}, { withCredentials: true }).then(res => { console.log(res.data); }) .catch(err => { console.error(err); });
     navigate("/auth");
  }  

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
       navigate("/auth");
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
      <div>
        <Link to="/data">Data Form</Link>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1 onClick={() => handleClick()}>Vite + React</h1>
      <h1 onClick={() => createEntry("image")}>Add entry to backend data</h1>
      <h1 onClick={() => getData()}>Show backend data</h1>
      <h1 onClick={() => registerUser("Matthew", "fake@email.com", "password")}>Create User</h1>
      <h1 onClick={() => loginUser("fake@email.com", "password")}>loginUser</h1>
      <h1 onClick={() => logoutUser()}>logout User</h1>
      <h1 onClick={() => checkUser()}>check user</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
}

function ProtectedLayout() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["auth"], queryFn: async () => { 
      const res = await axios.get("http://localhost:8080/user/auth/Matthew", {
         withCredentials: true
      });
      return res.data;
    },
    retry: false
  });
  console.log("MIDDLEWARE AUTH CHECK OUTSIDE RESPONSE:");
  console.log(isLoading)
  console.log(data);
  if (isLoading) return <div>Loading...</div>; // not logged in → redirect to /auth
  if (isError || (data.message=="User not logged in")) return <Navigate to="/auth"/>; // logged in → render the normal layout + nested routes 
  return  <App />;

return <App />;

}

export default ProtectedLayout
