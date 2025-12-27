import React from "react";

function Welcome({navigate}) {

    function handlenavigate(){
        navigate('/dashboard');
    }
  return (
    <>
      <div style={{ textAlign: "center", padding: "40px" }}>
        <h1>Welcome to My To-Do App</h1>
        <p>
          Organize your tasks efficiently with our simple and intuitive
          Kanban-style board. Drag and drop tasks between columns and stay
          productive!
        </p>
        <button style={{ backgroundColor: "lightblue", padding: "10px" , borderRadius: "5px"}} onClick={handlenavigate}>Go to dashboard..</button>
      </div>
    </>
  );
}

export default Welcome;
