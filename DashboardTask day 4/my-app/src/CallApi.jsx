import { useState, useEffect } from "react";

function CallApi() {
    const [userId, setUserId] = useState("");
    const [title, setTitle] = useState("");
    const [body, setBody] = useState("");
    const [requestData, setRequestData] = useState(null);
    const [responseData, setResponseData] = useState(null);

    // POST API using useEffect
    useEffect(() => {

        if (!requestData) return;

        async function createPost() {

            try {

                const response = await fetch(
                    "https://jsonplaceholder.typicode.com/posts",
                    {
                        method: "POST",

                        headers: {
                            "Content-Type": "application/json"
                        },

                        body: JSON.stringify(requestData)
                    }
                );

                const data = await response.json();

                setResponseData(data);

                console.log(data);

            } catch (error) {

                console.log("Error:", error);

            }
        }

        createPost();

    }, [requestData]);


    // Form Submit
    function handleSubmit(e) {

        e.preventDefault();

        setResponseData(null);

        setRequestData({
            userId: Number(userId),
            title: title,
            body: body
        });

    }


    return (

        <div>

            <h2>Create Post API</h2>

            <form onSubmit={handleSubmit}>

                <label>User ID:</label>

                <input
                    type="number"
                    value={userId}
                    onChange={(e) => setUserId(e.target.value)}
                    required
                />

                <br /><br />

                <label>Title:</label>

                <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                />

                <br /><br />

                <label>Body:</label>

                <textarea
                    value={body}
                    onChange={(e) => setBody(e.target.value)}
                    required
                />

                <br /><br />

                <button type="submit">Submit</button>

            </form>


            {/* Display API Response */}

            {responseData && (
    <div>
        <h2>API Response</h2>

        <pre>
            {JSON.stringify(responseData, null, 2)}
        </pre>

    </div>
)}

        </div>

    );

}

export default CallApi;