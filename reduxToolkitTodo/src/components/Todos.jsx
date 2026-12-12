import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { removeTodo, updateTodo } from '../features/todo/todoSlice'

function Todos() {

    const todos = useSelector(state => state.todos)
    const dispatch = useDispatch()

    const [editId, setEditId] = useState(null)
    const [editText, setEditText] = useState('')

    const editHandler = (todo) => {
        setEditId(todo.id)
        setEditText(todo.text)
    }

    const updateHandler = (id) => {
        dispatch(updateTodo({
            id: id,
            text: editText
        }))

        setEditId(null)
        setEditText('')
    }

    return (
        <>
            <div>Todos</div>

            <ul className="list-none">

                {todos.map((todo) => (

                    <li
                        className="mt-4 flex justify-between items-center gap-3 bg-zinc-800 px-4 py-2 rounded"
                        key={todo.id}
                    >

                        {editId === todo.id ? (

                            <input
                                type="text"
                                value={editText}
                                onChange={(e) => setEditText(e.target.value)}
                                className="bg-gray-700 text-white px-3 py-2 rounded"
                            />

                        ) : (

                            <div className="text-white">
                                {todo.text}
                            </div>

                        )}

                        <div className="flex gap-2">

                            {editId === todo.id ? (

                                <button
                                    onClick={() => updateHandler(todo.id)}
                                    className="bg-green-500 text-white px-3 py-1 rounded"
                                >
                                    Save
                                </button>

                            ) : (

                                <button
                                    onClick={() => editHandler(todo)}
                                    className="bg-blue-500 text-white px-3 py-1 rounded"
                                >
                                    Edit
                                </button>

                            )}

                            <button
                                onClick={() => dispatch(removeTodo(todo.id))}
                                className="bg-red-500 text-white px-3 py-1 rounded"
                            >
                                Delete
                            </button>

                        </div>

                    </li>

                ))}

            </ul>
        </>
    )
}

export default Todos