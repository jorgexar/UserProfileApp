import { useState, useEffect, useEffectEvent } from "react";

function UserProfile() {
  const [userId, setUserId] = useState(1);
  const [user, setUser] = useState(null);
  const [status, setStatus] = useState("loading");
  const statusMessages = {
    loading: "Loading",
    success: "Success",
    error: "Error",
  };
  useEffect(()=>{
    if(!user){return}
    document.title = `Viewing : ${user.name}`
  },[user])
  useEffect(()=>{
    document.title = "User Profile App"
  },[])
  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/users/${userId}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP error - status: ${response.status}`);
        }
        return response.json();
      })
      .then((json) => {
        console.log(json)
        setUser(json);
        setStatus(statusMessages.success)})
      .catch((error) => {
        console.error("Error:", error)
        setStatus(statusMessages.error);
      });
  }, [userId]);
  function showNext(){
    console.log("Looking for next user...")
    setUserId(userId+1)
  }
  function showPrev(){
    if(userId <= 1){return}
    console.log("Looking for previous user...")
    setUserId(userId-1)
  }
  return (<>
    <h1>Status : {status} </h1>
    {status === statusMessages.success && user && (
      <>
        <h3>Name: {user.name}</h3>
        <h3>Email: {user.email}</h3>
        <h3>Phone: {user.phone}</h3>
        <div className="controls">
        <button onClick={showPrev}>Previous User</button>
        <button onClick={showNext}>Next User</button>
        </div>
      </>
    )}
    
    
  </>);
}

export default UserProfile;
