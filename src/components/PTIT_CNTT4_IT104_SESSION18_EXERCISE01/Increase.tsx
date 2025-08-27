import React, { useReducer } from 'react'

export default function Increase() {
    const initialState = {
        count:0
    }
    const reducer = (state: any, action: any) => {
      switch (action.type) {
        case "INCREASE":
          return {count:state.count + action.payload}
        }
    }
    const [state, dispatch] = useReducer(reducer, initialState);
    const increase = () => {
        dispatch({ type: "INCREASE",payload:1});
    }
  return (
      <div>
          <p>{state.count}</p>
      <button onClick={increase}>Increase</button>
    </div>
  )
}
