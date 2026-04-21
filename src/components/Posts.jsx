import React, {useEffect} from "react"
import { usePostStore } from "../store/postStore.js"

function Posts() {
    const {posts, loading, fetchPosts, error} = usePostStore();
    useEffect(() => {
        fetchPosts()
    }, [fetchPosts])

    if(loading) return <p>Loading .........</p>
    if (error) return <p>{error}</p>

  return (
    <ul>{posts.map((p) => (
        <li key={p.id}>{p.name}</li>
    ))}</ul>
  )
}

export default Posts