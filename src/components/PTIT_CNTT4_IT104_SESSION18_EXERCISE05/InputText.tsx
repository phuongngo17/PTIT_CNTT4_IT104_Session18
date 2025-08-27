import React, { useReducer } from 'react'
export default function InputText() {
  const initialInput= {
    text:""
  }
  const inputText = (state: any, action: any) => {
    switch (action.type) {
      case "CHANGEINPUT":
        return {text:action.payload}
    }
    return state;
  }
  const [state, dispatch] = useReducer(inputText, initialInput);
  const handleInput = (e:React.ChangeEvent<HTMLInputElement>) => {
    dispatch({ type: "CHANGEINPUT", payload: e.target.value });
  }
  return (
    <div>
      <h2>{state.text}</h2>
      <input type="text" onChange={handleInput}/>
    </div>
  )
}
