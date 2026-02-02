import React, { useEffect, useState } from "react";


export default function GetUsers() {
  
    const [usersList, setUsersList] = useState([]);
    const [loading, setLoading] = useState(false);

  //gets all users greater than 30
  usersList
    .filter((u) => u.age > 20)
    .forEach((u) => console.log(u.firstName + " " + u.age));

  //gets all users whose name starts with E
  usersList.every((u) => console.log(u.firstName.startsWith("E")));

  async function GetListOfUsers()
  {
    try {
      setLoading(true);

      const apiResponse = await fetch("https://dummyjson.com/users");
      const response = await apiResponse.json();

      console.log(response?.users);

      if (response?.users) {
        setUsersList(response?.users);
        setLoading(false);
      } else {
        setUsersList([]);
      }
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  }


  //to trigger a render of users on page load.
  //   useEffect(() => {
  //     GetListOfUsers();
  //     console.log(usersList);
  //   }, []);

  return (
    <div>
      <h1>Get Users</h1>

      {/* CALL A LIST OF USERS ON CLICK */}
      <button onClick={GetListOfUsers}>
        {loading ? "Fetching users" : "Get Users"}
      </button>

      {usersList && usersList.length > 0
        ? usersList.map((user) => (
            <div
              style={{
                border: "none",
                backgroundColor: "#e9e9e9",
                margin: "2px",
                padding: "10px",
                borderRadius: "10px",
              }}
            >
              <p>
                {user.firstName} {user.lastName}
              </p>

              <p>{user.age > 30 ? "Adult" : "Youth"}</p>
            </div>
          ))
        : null}
    </div>
  );
}
