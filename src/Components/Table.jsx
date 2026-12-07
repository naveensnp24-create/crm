import axios from "axios"
import { useState, useEffect } from "react"

function Table() {
    const [user, setUser] = useState([])
    const [id, setId] = useState(0)
    const [editId, setEditId] = useState(0)
    const [name, setName] = useState("")
    const [username, setUsername] = useState("")
    const api_url = "https://jsonplaceholder.typicode.com/users"

    const fetchData = async () => {
        const value = await axios.get(api_url)
        setUser(value.data)
        const maxId = Math.max(...value.data.map(item => item.id))
        setId(maxId)
    }

    useEffect(() => {
        fetchData()
    }, [])

    const handleUpdate = async () => {
        const updateuser = {
            name: name,
            username: username,
        }
        await axios.put(`${api_url}/${editId}`, updateuser)
        setUser(
            user.map((item) =>
                item.id === editId ? { ...item, name: name, username: username } : item
            )
        )
        setName("")
        setUsername("")
        setEditId(0)
    }

    const handleEdit = (item) => {
        setName(item.name)
        setUsername(item.username)
        setEditId(item.id)
    }

    const handleAdd = async () => {
        const newId = id + 1
        const getuser = {
            id: newId,
            name: name,
            username: username,
        }
        const res = await axios.post(api_url, getuser)

        setUser([...user, { ...res.data, id: newId }])
        setId(newId)
        setName("")
        setUsername("")
    }

    const handleDelete = async (id) => {
        await axios.delete(`${api_url}/${id}`)
        setUser(user.filter((item) => item.id !== id))
    }

    return (
        <div className="flex flex-col md:flex-row items-center md:items-start justify-center gap-10 min-h-screen p-10 bg-slate-100">

            {/* Form panel */}
            <div className="flex flex-col items-center justify-center gap-5 w-80 p-6 rounded-xl border border-slate-200 bg-white shadow-md">
                <h2 className="text-lg font-semibold text-slate-800">Edit User</h2>

                <div className="flex flex-col gap-1 w-full">
                    <label className="text-sm font-medium text-slate-600">Name</label>
                    <input
                        className="rounded-md border border-slate-300 px-3 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />
                </div>

                <div className="flex flex-col gap-1 w-full">
                    <label className="text-sm font-medium text-slate-600">Username</label>
                    <input
                        className="rounded-md border border-slate-300 px-3 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                    />
                </div>

                <div className="flex gap-3 w-full">
                    <button
                        className="flex-1 rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-500"
                        onClick={handleAdd}
                    >
                        Add
                    </button>
                    <button
                        className="flex-1 rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                        onClick={handleUpdate}
                    >
                        Update
                    </button>
                </div>
            </div>

            {/* Table panel */}
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-md">
                <table className="w-full text-sm text-slate-700">
                    <thead className="bg-slate-800 text-white">
                        <tr>
                            <th className="px-4 py-3 text-left font-semibold">ID</th>
                            <th className="px-4 py-3 text-left font-semibold">Name</th>
                            <th className="px-4 py-3 text-left font-semibold">Username</th>
                            <th className="px-4 py-3 text-center font-semibold">Action</th>
                        </tr>
                    </thead>

                    <tbody>
                        {user.map((item) => (
                            <tr key={item.id} className="border-t border-slate-200 hover:bg-slate-50">
                                <td className="px-4 py-3">{item.id}</td>
                                <td className="px-4 py-3">{item.name}</td>
                                <td className="px-4 py-3">{item.username}</td>
                                <td className="px-4 py-3">
                                    <div className="flex justify-center gap-4">
                                        <button
                                            className="font-medium text-indigo-600 hover:text-indigo-800"
                                            onClick={() => handleEdit(item)}
                                        >
                                            Edit
                                        </button>
                                        <button
                                            className="font-medium text-red-600 hover:text-red-800"
                                            onClick={() => handleDelete(item.id)}
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default Table