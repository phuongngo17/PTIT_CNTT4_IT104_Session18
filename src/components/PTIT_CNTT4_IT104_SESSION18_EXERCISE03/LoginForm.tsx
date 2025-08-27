import React, { useCallback, useState } from 'react'

export default function LoginForm() {
    const [form, setForm] = useState({email:"",password:""});
    const handleChange = (e:React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setForm((prev) => ({
            ...prev, [name]: value
        }));
    }
    const handleSubmit = useCallback((e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        console.log(form);
    }, [form]);
  return (
    <div>
          <form action="" onSubmit={handleSubmit}>
              <label htmlFor="">Email</label><br />
              <input type="text" onChange={handleChange} name='email' value={form.email}/><br />
              <label htmlFor="">Password</label><br />
              <input type="password" onChange={handleChange} name='password' value={form.password} /><br />
              <button type='submit'>Submit</button>
        </form>
    </div>
  )
}
