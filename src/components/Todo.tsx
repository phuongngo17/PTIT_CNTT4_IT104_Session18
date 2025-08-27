import React, { useReducer } from 'react'
type Job = {
    id: number;
    title: string;
    completes: boolean;
}
export default function Todo() {
    const initial = {
        jobs: [
            {
                id: 1,
                title: "Học C++",
                completes:true
            },
            {
                id: 2,
                title: "Học python",
                completes: false
            }
        ]
    }
    const todoReducer = (state: any, action: any) => {
        switch (action.type) {
            case "ADD":
                return state;
            case "EDIT":
                return state;
            case "DELETE":
                return state;
            default:
                state;
        }
    }
    const [todos, dispatch] = useReducer(todoReducer, initial);
    const handleChange = (e:React.ChangeEvent<HTMLInputElement>) => {
        console.log(e.target.value);
        
    }
    const addTodo = () => {
        //bắn dispatch kèm thông tin công việc lên trên hàm render để xử lý
        const newTodo = {
            id: Math.floor(Math.random() * 9999999),
            title: "tên công việc",
            completes:false
        }
        dispatch({type:"ADD",payload:newTodo})
    }
  return (
    <div>
          <input type="text" onChange={handleChange}/>
          <button onClick={addTodo}>Thêm công việc</button>
          <h1>danh sách công việc</h1>
          {todos.jobs.map((item:Job, index:number) => {
              return <li key={index}>{item.title}</li>
          })}
    </div>
  )
}
