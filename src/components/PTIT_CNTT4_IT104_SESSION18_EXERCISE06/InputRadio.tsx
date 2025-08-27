import React, { useReducer } from 'react'

export default function InputRadio() {
    const initialGender = {
        gender:"Nam"
    }
    const genderInput = (state: any, action: any) => {
        switch (action.type) {
            case "CHANGEGENDER":
                return {gender:action.payload}
        }
        return state;
    }
    const [state, dispatch] = useReducer(genderInput, initialGender);
    const handleInputGender = (e:React.ChangeEvent<HTMLInputElement>) => {
        dispatch({ type: "CHANGEGENDER", payload: e.target.value });
    }
  return (
    <div>
        <form action="">
            <label htmlFor="">
                <input type="radio" name='gender' value='Nam' checked = {state.gender==="Nam"} onChange={handleInputGender}/>
                Nam 
            </label><br />
              <label htmlFor="">
                  <input type="radio" name='gender' value='Nữ' checked={state.gender === "Nữ"} onChange={handleInputGender} />
                  Nữ
              </label> <br />
              <label htmlFor="">
                  <input type="radio" name='gender' value='khác' checked={state.gender === "khác"} onChange={handleInputGender} />
                  khác
              </label>
              <p>Selected gender:{state.gender}</p>
        </form>
    </div>
  )
}
