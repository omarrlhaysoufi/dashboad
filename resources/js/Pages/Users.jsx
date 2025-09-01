import AuthenticatedLayout from "../Layouts/AuthenticatedLayout";
import { useState } from "react";
import { router } from "@inertiajs/react";

export default function Users({ users }) {
    const [form, setForm] = useState({ name: "", email: "", password: "" });
    const [editId, setEditId] = useState(null);

    const submit = (e) => {
        e.preventDefault();
        if (editId) {
            router.put(`/users/${editId}`, form);
        } else {
            router.post("/users", form);
        }
        setForm({ name: "", email: "", password: "" });
        setEditId(null);
    };

    const editUser = (user) => {
        setForm({ name: user.name, email: user.email, password: "" });
        setEditId(user.id);
    };

    const deleteUser = (id) => {
        if (confirm("Are you sure?")) {
            router.delete(`/users/${id}`);
        }
    };

    return (
        <AuthenticatedLayout>
            <h1 className="text-2xl font-bold mb-4">Users</h1>

            <form onSubmit={submit} className="mb-6 flex flex-wrap gap-2">
                <input
                    type="text"
                    placeholder="Name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="border p-2 bg-black"
                />
                <input
                    type="email"
                    placeholder="Email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="border p-2 bg-black"
                />
                {!editId && (
                    <input
                        type="password"
                        placeholder="Password"
                        value={form.password}
                        onChange={(e) => setForm({ ...form, password: e.target.value })}
                        className="border p-2 bg-black"
                    />
                )}
                <button type="submit" className="bg-green-500 text-white px-4 py-2">
                    {editId ? "Update" : "Add"}
                </button>
            </form>

            <table className="w-full border">
                <thead>
                    <tr className="bg-gray-200 dark:bg-gray-700">
                        <th className="p-2">Name</th>
                        <th>Email</th>
                        <th className="p-2">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map(user => (
                        <tr key={user.id} className="border-b">
                            <td className="p-2">{user.name}</td>
                            <td>{user.email}</td>
                            <td>
                                <button onClick={() => editUser(user)} className="bg-yellow-500 text-white px-2 py-1 mr-2">
                                    Edit
                                </button>
                                <button onClick={() => deleteUser(user.id)} className="bg-red-500 text-white px-2 py-1">
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </AuthenticatedLayout>
    );
}
