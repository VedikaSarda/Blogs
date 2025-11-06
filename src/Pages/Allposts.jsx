import {useState, useEffect} from 'react'
import dbAuthService from '../appwrite/dbAuth'
import {Container,  PostCard} from "../Components/index"

const Allposts = () => {
    const [posts, setPosts] = useState([]);
    useEffect(() => {
        dbAuthService.listAllPost()
        .then((post) => setPosts(post))
        .catch(console.error
        )
    })
  return (
    <div className='py-8'>
      <Container>
       <div className='flex flex-wrap'>
        {posts?.map((post) => (
           <div key={post.$id} className='p-2 w-1/4'>
            <PostCard {...post} />
            </div>
        )

        )}

       </div>
      </Container>
    </div>
  )
}

export default Allposts
