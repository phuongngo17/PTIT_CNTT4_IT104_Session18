import React, { useReducer, useState } from 'react'
type Todos = {
  id: number,
  name:string
}
type Action = 
  | { type: "ADD"; payload: string }
  | { type: "DELETE"; payload: number };

const reducer = (state: Todos[], action: Action):Todos[] => {
  switch (action.type) {
    case "ADD":
      if (action.payload.trim() === "") {
        return state;
      }
      return [...state, { id: Date.now(), name: action.payload }];
    default:
      return state;
  }
}
export default function TodoList() {
  const [todo, dispatch] = useReducer(reducer,[
    {
      id: 1,
      name:"Quét nhà"
    },
    {
      id: 2,
      name: "Giặt quần áo"
    },
    {
      id: 3,
      name: "Code"
    }
  ]);
  const [value, setValue] = useState("");
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && value.trim() !== "") {
      dispatch({ type: "ADD", payload: value });
      setValue("");
    }
  };
  return (
    <div style={styles.container}>
      <input type="text" style={styles.input} placeholder='nhập tên công việc'
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
      />
      
      <div style={styles.list}>
        {todo.map((item) => (
          <div key={item.id} style={styles.todoItem}>
            <span>{item.name}</span>
            <button style={styles.delete}>Xóa</button>
          </div>
        ))}
      </div>
    </div>
  )
}
const styles: { [key: string]: React.CSSProperties } = {
  container: {
    maxWidth: "400px",
    margin: "50px auto",
    padding: "20px",
  },
  input: {
    width: "100%",
    padding: "10px",
    fontSize: "15px",
    borderRadius: "5px",
    border: "1px solid #ddd",
    marginBottom: "15px",
    
  },
  list:{
    display: "flex",
    flexDirection: "column",
    gap:"10px"
  },
  todoItem: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "10px 15px",
    background: "#fff",
    borderRadius: "5px",
    
  },
  delete:{
    background: "#e74c3c",
    border: "none",
    padding: "5px 15px",
    borderRadius: "5px",
    color: "white",
    cursor:"pointer"
  }
}