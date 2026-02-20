import React, { useState} from "react";

const Feed = () => {

    const [ posts, setPosts ] = useState([
        {
            _id: "1",
            image:"https://ik.imagekit.io/bpnp6ihg4l/image_pq508aOKZ.jpg",
            caption:"Beautiful Scenery",
        }
    ])

    return (

        <section className="feed-section"> 
        {

            posts.length > 0 ? (
                posts.map( ( post )  => (
                    <div key={post._id} className="post-card">
                        <img src={post.image} alt={post.caption} />
                        <p>{post.caption}</p>
                    </div>
                )
            )
            ) : (
                <h1>No post available</h1>
            )
        }
        </section>
       
    )
}

export default Feed