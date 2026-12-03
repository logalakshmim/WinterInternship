import { useEffect, useState } from "react"

function Basic() {
  const [post, setPost] = useState(null)
  const [error, setError] = useState("")

  useEffect(() => {
    let isActive = true

    async function loadPost() {
      try {
        const response = await fetch("https://jsonplaceholder.typicode.com/posts/1")

        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`)
        }

        const postData = await response.json()

        if (isActive) {
          setPost(postData)
        }
      } catch (requestError) {
        console.error("Failed to fetch post:", requestError)
        if (isActive) {
          setError("Could not load the post. Check your internet connection and try again.")
        }
      }
    }

    loadPost()

    return () => {
      isActive = false
    }
  }, [])

  return (
    <main className="min-h-screen bg-slate-50 p-6 text-slate-900 sm:p-10">
      <section className="mx-auto max-w-2xl rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-semibold">Hi</h1>
        {error ? (
          <p className="mt-4 text-sm text-red-700" role="alert">
            {error}
          </p>
        ) : post ? (
          <article className="mt-4">
            <h2 className="text-lg font-medium">{post.title}</h2>
            <p className="mt-2 text-sm text-slate-600">Post ID: {post.id}</p>
          </article>
        ) : (
          <p className="mt-4 text-sm text-slate-600" role="status">
            Loading post...
          </p>
        )}
      </section>
    </main>
  )
}

export default Basic
