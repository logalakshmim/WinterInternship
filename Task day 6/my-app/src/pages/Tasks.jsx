import { useState, useEffect } from "react";

function Tasks() {

    // Store API data
    const [tasks, setTasks] = useState([]);

    // Loading state
    const [loading, setLoading] = useState(true);

    // Error state
    const [error, setError] = useState("");

    // Fetch API
    useEffect(() => {

        async function getTasks() {

            try {

                const response = await fetch(
                    "https://jsonplaceholder.typicode.com/todos"
                );

                if (!response.ok) {
                    throw new Error("Failed to fetch tasks");
                }

                const data = await response.json();

                setTasks(data);

            }

            catch (error) {

                setError(error.message);

            }

            finally {

                setLoading(false);

            }

        }

        getTasks();

    }, []);

    return (

        <div className="tasks-page">

            <h1>My Tasks</h1>

            <p>View all your tasks here.</p>

            {loading && <p>Loading tasks...</p>}

            {error && <p>{error}</p>}

            {!loading && !error && (

                <table>

                    <thead>

                        <tr>
                            <th>ID</th>
                            <th>Task Title</th>
                            <th>Status</th>
                        </tr>

                    </thead>

                    <tbody>

                        {tasks.map((task) => (

                            <tr key={task.id}>

                                <td>{task.id}</td>

                                <td>{task.title}</td>

                                <td>

                                    {task.completed ? (
                                        <span className="completed">
                                            Completed
                                        </span>
                                    ) : (
                                        <span className="pending">
                                            Pending
                                        </span>
                                    )}

                                </td>

                            </tr>

                        ))}

                    </tbody>

                </table>

            )}

        </div>

    );

}

export default Tasks;