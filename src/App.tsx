import React from 'react'
import UseReducer from './components/UseReducer'
import Todo from './components/Todo'
import Increase from './components/PTIT_CNTT4_IT104_SESSION18_EXERCISE01/Increase'
import UserList from './components/PTIT_CNTT4_IT104_SESSION18_EXERCISE02/UserList'
import LoginForm from './components/PTIT_CNTT4_IT104_SESSION18_EXERCISE03/LoginForm'
import ColorPicker from './components/PTIT_CNTT4_IT104_SESSION18_EXERCISE04/ColorPicker'
import InputText from './components/PTIT_CNTT4_IT104_SESSION18_EXERCISE05/InputText'
import InputRadio from './components/PTIT_CNTT4_IT104_SESSION18_EXERCISE06/InputRadio'
import TodoList from './components/PTIT_CNTT4_IT104_SESSION18_EXERCISE07/TodoList'
import TodoList2 from './components/PTIT_CNTT4_IT104_SESSION18_EXERCISE08/TodoList2'
import LoginForms from './components/PTIT_CNTT4_IT104_SESSION18_EXERCISE09/LoginForms'

export default function App() {
  return (
    <div>
      <UseReducer></UseReducer>
      <hr />
      <Todo></Todo>
      <hr />
      <Increase></Increase>
      <hr />
      <UserList></UserList>
      <hr />
      <LoginForm></LoginForm>
      <hr />
      <ColorPicker></ColorPicker>
      <hr />
      <InputText></InputText>
      <hr />
      <InputRadio></InputRadio>
      <hr />
      <TodoList></TodoList>
      <hr />
      <TodoList2></TodoList2>
      <hr />
      <LoginForms></LoginForms>
    </div>
  )
}
