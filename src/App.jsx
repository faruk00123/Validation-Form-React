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
    <div  className='size-24 bg-conic/decreasing from-violet-700 via-lime-300 to-violet-700 flex w-full h-screen justify-center items-center'>
      <form onSubmit={handleSubmit} className='flex flex-col w-92 bg-yellow-500/70 text-black p-4 rounded space-y-2 shadow-sm shadow-blue-400'>
      
        <h1 className='text-black text-center border-b border-red-600 font-semibold text-2xl'>Validation Form</h1>
        <div>
        <label className='font-semibold'>Name: </label>
        <input value={name} onChange={(e) => setName(e.target.value)} className='border-blue-600 hover:border-pink-600 border rounded w-full mt-1 p-1 text-sm' type="text" id='name' name='name' placeholder='Your Name'/>
        {
          errors.name && <p className='text-white text-sm italic'>{errors.name}</p>
        }
        </div>
        <div>
        <label className='font-semibold'>Email: </label>
        <input value={email} onChange={(e) => setEmail(e.target.value)} className='border-blue-600 hover:border-pink-600 border rounded w-full mt-1 p-1 text-sm' type="email" id='email' name='email' placeholder='Your Email'/>  
        {
          errors.email && <p className='text-white text-sm italic'>{errors.email}</p>
        }
        </div>
        <div>
        <label className='font-semibold'>Message: </label>
        <textarea value={message} onChange={(e) => setMessage(e.target.value)} rows={5} className='border-blue-600 hover:border-pink-600 border rounded w-full mt-1 p-1 text-sm' name="messeg" id="messeg" placeholder='Your Message'></textarea>
        {
          errors.message && <p className='text-white text-sm italic'>{errors.message}</p>
        }
        </div>


        <button className='bg-blue-700 transition-all duration-100 after:bg-blue-700 cursor-pointer text-white py-2 px-3 rounded text-xl mt-1 hover:bg-green-700 focus:bg-black' type='submit'>Submit</button>
        <div className='bg-pink-500/50 py-1'>

          <ul className='flex justify-between items-center gap-3'>
            <p className='ml-1 text-xl justify- flex'><a target='blank' href="https://mail.google.com/mail/u/0/#inbox"><i class="hover:text-blue-500 transition-all fa-solid fa-envelope"></i></a><span className='text-sm pt-1 pl-1'>omorfaruktamim01788@gmail.com</span></p>
            
            <li className='bg-black px-1 text-white rounded '><a className='hover:text-blue-500 transition-all' target='blank' href="https://github.com/faruk00123?tab=repositories"><i class="fa-brands fa-github"></i></a></li>
            <li className='bg-black px-1 text-white rounded mr-1'><a className='hover:text-blue-500 transition-all' target='blank' href="https://www.facebook.com/share/1PGvQi47YP/?mibextid=wwXIfr"><i class="fa-brands fa-facebook-f"></i></a></li>
          </ul>
        </div>
      </form>
    </div>
  )
}

export default App