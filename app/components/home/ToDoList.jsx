"use client"
import React, { useState } from 'react'

const ToDoList = () => {
    const [data, setData] = useState([])
    const [list, setList] = useState({
        task: "",
    })

    const submitTask = (e) => {
        e.preventDefault();
        setData((item) => {
            return [...item, list]
        })
        setList({ 
            task: "",
        })

    };

    
    const deleteData = (index) => {
        setData((prev) => prev.filter((_, i) => i !== index));

            

     
        setList({
            task: "",

        }

        )
    }

    console.log(data, "data")
    return (

        <div>

            <h1 className=' text-4xl text-center '> To Do List</h1>

            <form onSubmit={submitTask} className='max-w-150 w-full flex gap-6 mt-10 mx-auto'>

                <input value={list.task} onChange={(e) => setList({ ...list, task: e.target.value })} className=' max-w-112.5  text-lg border-black border-2 w-full outline-none pl-1 ' type="text" placeholder=' ADD ' />

                <button
                    type="submit"
                    className="text-white bg-[#130017] cursor-pointer text-bold text-[14px] px-5 py-3.5 max-md:px-3 rounded-sm hover:bg-[white] hover:text-[#130017] duration-300 border border-[#130017]"
                >
                    Click Me!
                </button>

            </form>

            {data && (<div className="border p-5">
                <div className="flex flex-col w-full gap-2">
                    <h1>To do List</h1>


                    {data.map((obj, i) => (
                        <div key={i} className='flex justify-between items-center px-6 py-2 border rounded-2xl'>
                            <p>{obj.task}</p>
                            <button onClick={() => deleteData(i)}>delete</button>
                        </div>
                    ))}
                </div>

            </div>

            )}

        </div>
    )
}

export default ToDoList