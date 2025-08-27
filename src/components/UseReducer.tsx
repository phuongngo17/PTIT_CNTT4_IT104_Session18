import React, { useReducer } from 'react'

export default function UseReducer() {
    const initialState = {
        count:0
    };
    const reducer = (state:any,action:any) => {
        // console.log(action);
        // if (action == "Increase") {
        //     return {count:state.count + 1}
        // }
        // return state;
        switch (action.type) {
            case "Increase":
                return { count: state.count + action.payload }
            case "Decrease":
                return { count: state.count - action.payload }
            default:
                return 
        }
    }
    const [state, dispatch] = useReducer(reducer, initialState);
    const increase = () => {
        dispatch({ type: "Increase",payload:3 });
    }
    const decrease = () => {
        dispatch({ type: "Decrease", payload: 1 });
    }
  return (
    <div>
          <h1>useReducer</h1>
          <p>giá trị count:{state.count}</p>
          <button onClick={increase}>click</button>
          <button onClick={decrease}>giảm</button>
    </div>
  )
}
