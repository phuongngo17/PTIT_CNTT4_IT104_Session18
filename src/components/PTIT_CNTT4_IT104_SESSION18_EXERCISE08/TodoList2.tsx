import React, { useReducer, useState } from 'react'
type Todos = {
  id: number,
  name:string
}
type State = {
    todos: Todos[];
    modalOpen: boolean;
    todoDelete: number | null;
};
type Action =
    | { type: "ADD"; payload: string }
    | { type: "DELETE"; payload: number }
    | { type: "OPEN"; payload: number }
    | { type: "CLOSE" };

const reducer = (state:State, action: Action):State => {
  switch (action.type) {
    case "ADD":
      if (action.payload.trim() === "") {
        return state;
      }
        return { ...state,todos:[...state.todos, { id: Date.now(), name: action.payload }] }
    case "DELETE":
        return {
            ...state, todos: state.todos.filter((item) => item.id !== action.payload),
            modalOpen: false,
            todoDelete: null
          }   
    case "OPEN":
        return { ...state, modalOpen: true, todoDelete: action.payload };
    case "CLOSE":
        return { ...state, modalOpen: false, todoDelete: null };
    default:
      return state;
  }
}
export default function TodoList2() {
    const [state, dispatch] = useReducer(reducer, {
        todos: [
            {
                id: 1,
                name: "Quét nhà"
            },
            {
                id: 2,
                name: "Giặt quần áo"
            },
            {
                id: 3,
                name: "Code"
            }
        ],
        modalOpen: false,
        todoDelete:null,
  });
  const [value, setValue] = useState("");
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && value.trim() !== "") {
      dispatch({ type: "ADD", payload: value });
      setValue("");
    }
    };
    const confirmDelete = () => {
        if (state.todoDelete !== null) {
            dispatch({ type: "DELETE", payload: state.todoDelete });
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
            {state.todos.map((item) => (
            <div key={item.id} style={styles.todoItem}>
                <span>{item.name}</span>
                    <button style={styles.delete} onClick={() => dispatch({type:"OPEN",payload:item.id})}>Xóa</button>
            </div>
            ))}
        </div>
          {state.modalOpen && (
              <div style={styles.modalDeletes}>
                  <div style={styles.modal}>
                      <h3>Bạn có chắc muốn xóa</h3>
                      <div style={styles.modalAction}>
                          <button style={styles.cancel} onClick={() => dispatch({ type: "CLOSE" })}>Hủy</button>
                          <button style={styles.confirm} onClick={confirmDelete}>Đồng ý</button>
                      </div>

                  </div>
              </div>
        )}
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
    },
    modalDeletes: {
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        background: "rgba(0,0,0,0.5)",
        display: "flex",
        justifyContent: "center",
        alignItems:"center"
    },
    modal: {
        background: "#fff",
        padding: "20px",
        borderRadius: "8px",
        textAlign: "center",
        minWidth:"300px"
    },
    modalAction: {
        display: "flex",
        justifyContent: "space-around",
        marginTop:"15px",
    },
    cancel: {
        background: "#95a5a6",
        border: "none",
        padding: "8px 15px",
        borderRadius: "5px",
        color: "white",
        cursor:"pointer"
    },
    confirm: {
        background: "#e74c3c",
        border: "none",
        padding: "8px 15px",
        borderRadius: "5px",
        color: "white",
        cursor:"pointer"
    }
}