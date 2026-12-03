import { useState } from "react";

const STORAGE_KEY = "pulseworks-users";

const initialForm = {
    fullName: "",
    email: "",
    age: "",
    role: "student",
};

function readSavedUsers() {
    try {
        const savedUsers = localStorage.getItem(STORAGE_KEY);
        const parsedUsers = savedUsers ? JSON.parse(savedUsers) : [];

        if (!Array.isArray(parsedUsers)) {
            throw new Error("Saved user data is not a list.");
        }

        return { users: parsedUsers, error: "" };
    } catch (error) {
        return { users: [], error: `Could not load saved users: ${error.message}` };
    }
}

function UserManagement() {
    const [savedData] = useState(readSavedUsers);
    const [users, setUsers] = useState(savedData.users);
    const [form, setForm] = useState(initialForm);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [deletingId, setDeletingId] = useState(null);
    const [listError, setListError] = useState(savedData.error);
    const [formMessage, setFormMessage] = useState("");

    function handleChange(event) {
        const { name, value } = event.target;
        setForm((currentForm) => ({ ...currentForm, [name]: value }));
    }

    async function handleSubmit(event) {
        event.preventDefault();
        setIsSubmitting(true);
        setFormMessage("");

        try {
            const newUser = {
                id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
                name: form.fullName.trim(),
                email: form.email.trim(),
                age: Number(form.age),
                role: form.role,
            };
            const nextUsers = [newUser, ...users];
            localStorage.setItem(STORAGE_KEY, JSON.stringify(nextUsers));
            setUsers(nextUsers);
            setForm(initialForm);
            setFormMessage("User created successfully.");
            setListError("");
        } catch (error) {
            setFormMessage(`Could not save user in this browser: ${error.message}`);
        } finally {
            setIsSubmitting(false);
        }
    }

    async function handleDelete(user) {
        setDeletingId(user.id);

        try {
            const nextUsers = users.filter((item) => item.id !== user.id);
            localStorage.setItem(STORAGE_KEY, JSON.stringify(nextUsers));
            setUsers(nextUsers);
            setListError("");
        } catch (error) {
            setListError(`Could not delete user from this browser: ${error.message}`);
        } finally {
            setDeletingId(null);
        }
    }

    return (
        <section className="users-page">
            <header className="users-header">
                <div>
                    <p className="users-eyebrow">Workspace</p>
                    <h1>User management</h1>
                    <p className="users-description">Create and manage student accounts on this browser.</p>
                </div>
                <span className="users-count">{users.length} users</span>
            </header>

            <div className="users-grid">
                <section className="users-panel create-user-panel">
                    <div className="panel-heading">
                        <div>
                            <h2>Add a new user</h2>
                            <p>Enter the user's details below.</p>
                        </div>
                    </div>

                    <form className="user-form" onSubmit={handleSubmit}>
                        <label>
                            Full name
                            <input
                                type="text"
                                name="fullName"
                                placeholder="Enter your name"
                                value={form.fullName}
                                onChange={handleChange}
                                autoComplete="name"
                                required
                            />
                        </label>

                        <label>
                            Email
                            <input
                                type="email"
                                name="email"
                                placeholder="Enter your email"
                                value={form.email}
                                onChange={handleChange}
                                autoComplete="email"
                                required
                            />
                        </label>

                        <label>
                            Age
                            <input
                                type="number"
                                name="age"
                                placeholder="Enter age"
                                value={form.age}
                                onChange={handleChange}
                                min="1"
                                max="120"
                                required
                            />
                        </label>

                        <label>
                            Role
                            <select name="role" value={form.role} onChange={handleChange}>
                                <option value="student">Student</option>
                            </select>
                        </label>

                        {formMessage && (
                            <p className={formMessage.includes("successfully") ? "users-success" : "users-error"} role="status">
                                {formMessage}
                            </p>
                        )}

                        <button className="create-user-button" type="submit" disabled={isSubmitting}>
                            {isSubmitting ? "Creating..." : "Create user"}
                        </button>
                    </form>
                </section>

                <section className="users-panel user-list-panel">
                    <div className="panel-heading">
                        <div>
                            <h2>All users</h2>
                            <p>Users currently registered in the system.</p>
                        </div>
                    </div>

                    {listError && <p className="users-error list-error" role="alert">{listError}</p>}

                    {users.length === 0 ? (
                        <p className="users-empty">No users yet. Add the first user using the form.</p>
                    ) : (
                        <div className="users-table-wrap">
                            <table className="users-table">
                                <thead>
                                    <tr>
                                        <th>Name</th>
                                        <th>Email</th>
                                        <th>Age</th>
                                        <th>Role</th>
                                        <th><span className="visually-hidden">Actions</span></th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {users.map((user) => (
                                        <tr key={user.id ?? user.email}>
                                            <td className="user-name">{user.fullName ?? user.name ?? "—"}</td>
                                            <td>{user.email ?? "—"}</td>
                                            <td>{user.age ?? "—"}</td>
                                            <td><span className="user-role">{user.role ?? "student"}</span></td>
                                            <td>
                                                <button
                                                    className="delete-user-button"
                                                    type="button"
                                                    onClick={() => handleDelete(user)}
                                                    disabled={deletingId === user.id}
                                                    aria-label={`Delete ${user.fullName ?? user.name ?? "user"}`}
                                                >
                                                    {deletingId === user.id ? "Deleting..." : "Delete"}
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </section>
            </div>
        </section>
    );
}

export default UserManagement;
