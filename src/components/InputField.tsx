import React from 'react'

interface Props{
  todo: string;
  setTodo: React.Dispatch<React.SetStateAction<string>>;
  handleAdd: (e : React.FormEvent<EventTarget>) => void;
}

const InputField : React.FC <Props>= ({todo, setTodo, handleAdd}) => {
  return (
    <form className='flex w-9/10 relative items-center' onSubmit={handleAdd}>
      <input className='w-full rounded-2xl py-5 px-6 text-xl shadow-md/30 focus:shadow-[0_0_10px_1000px_rgba(0,0,0,0.5)] outline-none bg-gray-300' type="input" placeholder='Enter a task'
      value={todo}
      onChange={(e) => setTodo(e.target.value)}/>
      <button className='absolute w-10 h-13 m-2 rounded-2xl right-0 text-xl bg-blue-300 hover:bg-blue-500 hover:scale-75 shadow-md' type='submit'>Go</button>
    </form>
  )
}

export default InputField