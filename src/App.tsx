import { useRef, useState } from 'react'
import appStyle from './app.module.css'

function App() {
    const [todoList, setTodoList] = useState<string[]>([])
    const inputRef = useRef<HTMLInputElement>(null)

    function Add() {
        if (inputRef.current) {
            setTodoList([...todoList, inputRef.current.value])
            inputRef.current.value = ""
        }
    }

    return (
        <>
            <h1>Todo List</h1>
            {
                todoList.map((todo, index) =>
                    <Item todo={todo} index={index} remove={
                        () => setTodoList(todoList.filter((_, i) => i !== index))
                    }></Item>
                )
            }
            <div>
                <input type='text' ref={inputRef}></input>
                <button onClick={Add}>+</button>
            </div>
        </>
    )
}

type ItemProps = {
    todo: string,
    index: number,
    remove: () => void
}
function Item({ todo, index, remove } : ItemProps) {
    return (
        <div key={index}>
            <span className={appStyle.todo}>{todo}</span>
            <button onClick={remove}>X</button>
        </div>
    )
}

export default App
