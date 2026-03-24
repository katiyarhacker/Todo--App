import React, { useState,useEffect } from "react";

function TodoApp() {
 const[task,setTask]=useState("");
 
 const [todos, setTodos] = useState(() => {
  const saved = localStorage.getItem("todos");
  return saved ? JSON.parse(saved) : [];
});
 const[editIndex,setEditIndex]=useState(null);
 

  function AddTo(){
    if(task.trim() =="")
      return alert("enter value");

    const alreadyExists=todos.some((item) => item.text.toLowerCase() === task.toLowerCase());
    if(alreadyExists){
      return alert("Task already exists");
    }

    setTodos([...todos, { text: task, completed: false }]);
    setTask("");
    console.log(todos);

    if(editIndex !==null){
      const update=todos.map((item,index) => 
        index === editIndex ?  { ...item, text: task }:item)
      setTodos(update);
      setEditIndex(null);
  }
  else{
     setTodos([...todos, { text: task, completed: false }]);
  }
}

  const deletebtn=(index)=>{
    const updatedList=todos.filter((_,i)=> i!==index);
    setTodos(updatedList);
  }

  const EditTodo=(index)=>{
    setTask(todos[index].text);
    setEditIndex(index);

  };

  const toggleComplete = (index) => {
  const updatedTodos = todos.map((item, i) =>
    i === index
      ? { ...item, completed: !item.completed }
      : item
  );

  setTodos(updatedTodos);
};

useEffect(() => {
  localStorage.setItem("todos", JSON.stringify(todos));
}, [todos]);


  return (
    <div className="container">
      <div className="content-box">
        <h3 id="heading">ToDo App</h3>
        <input  
        type="text" 
        id="inp-box"
        placeholder="enter text"
        value={task} 
        onChange={(e)=>setTask(e.target.value)}
        onKeyDown={(e)=>{
          if(e.key =='Enter'){
            AddTo();
          }
        }}/>
        <button id="btn" onClick={AddTo}>Add</button>
        <div>
        <ul >

          {todos.map((item,index)=>(
            <li id="list" key={index}> <span
        style={{
          textDecoration: item.completed ? "line-through" : "none"
        }}
      >
        {item.text}
      </span>
      
       <button onClick={() => toggleComplete(index)}>
        ✔️
      </button>

            <button id="dlt-btn" onClick={()=>EditTodo(index) }>Edit</button>
             <button id="dlt-btn" onClick={()=>deletebtn(index)}>delete</button></li>
           
          ))}
        </ul>
      </div>
      </div>
      
    </div>
   
  )
}

export default TodoApp