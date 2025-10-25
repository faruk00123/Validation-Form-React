import React, { useState } from 'react'

const App = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  //console.log(name);
  //console.log(email);
  //console.log(message);

  const handleSubmit = (e) =>{
      e.preventDefault();

      if(validateForm()){
        alert(`Hi, Your Name: ${name}! and Your Email: ${email}! and Your Message: ${message}! Thanks for submitting the form!`)
        setName('')
        setEmail('')
        setMessage('')
      }
  }

  const [errors, setErrors] = useState('')
  // check form validation
  const validateForm = () => {
    // const newErrors = {name: "Name is required", email: "Invalid email! please correct it.", message: "Message cannot be empty!"
    const newErrors = {};
    if(!name.trim()) newErrors.name = "Name is required"
    if(!email.trim() || !/^\S+@\S+\.\S+$/.test(email)) newErrors.email = "Invalid email! please correct it."
    if(!message.trim()) newErrors.message = "Message cannot be empty!"
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  return (
    <div  className='bg-black flex w-full h-screen justify-center items-center'>
      <form onSubmit={handleSubmit} className='flex flex-col w-92 bg-white text-black p-4 rounded space-y-2 shadow-sm shadow-blue-400'>
      
        <h1 className='text-black text-center border-b border-red-600 font-semibold text-2xl'>Validation Form</h1>
        <div>
        <label className='font-semibold'>Name: </label>
        <input value={name} onChange={(e) => setName(e.target.value)} className='border-blue-400 border rounded w-full mt-1 p-1 text-sm' type="text" id='name' name='name' placeholder='Your Name'/>
        {
          errors.name && <p className='text-red-500 text-sm italic'>{errors.name}</p>
        }
        </div>
        <div>
        <label className='font-semibold'>Email: </label>
        <input value={email} onChange={(e) => setEmail(e.target.value)} className='border-blue-400 border rounded w-full mt-1 p-1 text-sm' type="email" id='email' name='email' placeholder='Your Email'/>  
        {
          errors.email && <p className='text-red-500 text-sm italic'>{errors.email}</p>
        }
        </div>
        <div>
        <label className='font-semibold'>Message: </label>
        <textarea value={message} onChange={(e) => setMessage(e.target.value)} rows={5} className='border-blue-400 border rounded w-full mt-1 p-1 text-sm' name="messeg" id="messeg" placeholder='Your Message'></textarea>
        {
          errors.message && <p className='text-red-500 text-sm italic'>{errors.message}</p>
        }
        </div>


        <button className='bg-blue-700 cursor-pointer text-white py-1 px-3 rounded text-xl mt-1' type='submit'>Submit</button>
      </form>
    </div>
  )
}

export default App