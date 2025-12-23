"use client"
import React, { useState } from 'react'
import { toast } from 'react-toastify';

const Footer = () => {
    const [data, setData] = useState("")
    const [form, setForm] = useState({
        name: "",
        email: "",
        phone: "",
        desc: "",

    }

    );
    const submitform = (e) => {
        e.preventDefault();
        toast.success("done")
        setData(form);
        setForm(
            {
                name: "",
                email: "",
                phone: "",
                desc: "",
            }

        )
    };
    const editData = () => {
        setForm({
            name: data.name,
            phone: data.phone,
            desc: data.desc,
            email: data.email
        }

        )

    };
    const deleteData = () => {
        setData("");
        setForm({
            name: "",
            phone: "",
            desc: "",
            email: "",

        });
    }

    return (


        <div>
            <form onSubmit={submitform}>
                <div className=' flex gap-10 mb-2.5  ml-5 w-fit border-2 '>
                    <label htmlFor="name">name: </label>
                    <input onChange={(e) => setForm({ ...form, name: e.target.value })} className='outline-none' id='name' type="text" placeholder='Gunjan' value={form.name} required />
                </div>
                <div className=' flex gap-10 mb-2.5 ml-5  w-fit border-2'>
                    <label htmlFor="mail">Email </label>
                    <input onChange={(e) => setForm({ ...form, email: e.target.value })} className='outline-none' id='mail' type="email" placeholder='bishnoi@gmail.com' value={form.email} required />
                </div>
                <div className={`flex gap-10 mb-2.5 ml-5  w-fit border-2 ${form.phone.length === 0 ? "border-black" : form.phone.length === 10 ? "border-green-500"
                    : "border-red-400"} `} >
                    <label htmlFor="number">number </label>
                    <input
                        onChange={(e) => {
                            if (e.target.value.length <= 10) {
                                setForm({ ...form, phone: e.target.value })
                            }
                        }}
                        className="outline-none"
                        id="number"
                        type="number"
                        value={form.phone}
                        placeholder="1234567890"
                        required
                    />

                </div>

                <textarea placeholder=' desc.' className='flex gap-10 mb-2.5 ml-5 outline-none  w-fit border-2' value={form.desc} onChange={(e) => setForm({ ...form, desc: e.target.value })}>

                </textarea>
                <div className="flex gap-10 mb-2.5 ml-5  w-fit ">
                    <button
                        type="submit"
                        className="text-white bg-[#130017] cursor-pointer text-bold text-[14px] px-5 py-[13px] max-md:px-3 max-md:py-[7px] rounded-sm hover:bg-[white] hover:text-[#130017] duration-300 border border-[#130017]"
                    >
                        Send message
                    </button>
                </div>


            </form>
            {data && (<div className="border p-5">
                <div className="flex justify-between items-center gap-2">
                    <h1>Submit data</h1>
                    <div className="flex gap-2">
                        <button onClick={editData}>edit</button>
                        <button onClick={deleteData}>delete</button>
                    </div>
                </div>
                <p>{data.name}</p>
                <p>{data.phone}</p>
                <p>{data.desc}</p>
                <p>{data.email}</p>
            </div>

            )
            }
        </div>

    )
}

export default Footer