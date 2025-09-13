import React, { useEffect, useRef, useState } from 'react'
import type { Todo } from '../models'
import { AiFillDelete, AiFillEdit } from 'react-icons/ai'
import { MdDone } from 'react-icons/md'
import { SortableContext, useSortable, verticalListSortingStrategy, arrayMove } from '@dnd-kit/sortable'

type Props = {
  todo: Todo,
  todos: Todo[],
  setTodos: React.Dispatch<React.SetStateAction<Todo[]>>,
}

const SingleTodo = ({todo, todos, setTodos} : Props) => {
  const [edit, setEdit] = useState<boolean>(false)
  const [editTodo, setEditTodo] = useState<string>(todo.todo)
  const handleDone = (id: number) => {
    setTodos(todos.map(todo => 
      todo.id===id? {...todo, isDone :!todo.isDone}: todo
      )
    );
  };
  const handleDelete = (id: number) => {
    setTodos(todos.filter(todo => todo.id !== id ));
  }

  const handleEdit = (e : React.FormEvent<EventTarget>, id: number) => {
    e.preventDefault();
    setTodos(todos.map(todo => (
      todo.id === id ? {...todo, todo: editTodo} : todo
    )))
    setEdit(false);
  }

  const inputRef = useRef<HTMLInputElement>(null)
  useEffect(() => {
    inputRef.current?.focus();
  }, [edit])
  let id:number = todo.id

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({id})

  const style = {
    transform: transform ? `translate3d(${transform.x}px, ${transform.y}px, 0)`: undefined,
    transition,
  }

  return (
    <form ref={setNodeRef} style={style} {...attributes} {...listeners} className='flex items-center w-9/10 rounded-xl mt-3 p-4 bg-yellow-400 todo hover:shadow-[0_0_5px_rgba(0,0,0,0.25)] hover:scale-101' onSubmit={e => handleEdit(e, todo.id)}>
      {
        edit? (
          <input ref={inputRef} type="text" value={editTodo} onChange={(e) => setEditTodo(e.target.value)} className='flex-1 p-2 text-xl bg-gray-300'/>
        ):(
          todo.isDone ? (
            <s className='flex-1 p-2 text-xl'>{todo.todo}</s>
          ):(
            <span className='flex-1 p-2 text-xl'>{todo.todo}</span>
          )
        )
      }
      
      <div className='flex'>
        <span className="icon" onClick={() => {
          if (!edit){
              setEdit(!edit);
            }
          }
        }>
          <AiFillEdit />
        </span>
        <span className="icon" onClick={() => handleDelete(todo.id)}>
          <AiFillDelete />
        </span>
        <span className="icon" onClick={() => handleDone(todo.id)}>
          <MdDone />
        </span>
      </div>
    </form>
  )
}

export default SingleTodo