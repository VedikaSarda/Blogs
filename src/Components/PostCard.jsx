import dbauthService from '../appwrite/dbAuth'
import {Link} from 'react-router-dom'
const PostCard = ({
  $id,
  tittle,
  featuredImage
}) => {
  return (
   <Link
   to={`/post/${$id}`}>
    <div className='w-full rounded-xl p-4 bg-gray-100'>
      <div className='w-full justify-center mb-4'>
        <img src={dbauthService.filePreview(featuredImage)} alt={tittle} 
        className='rounded-xl'/>

      </div>
      <h2 className='text-xl font-bold'>{tittle}</h2>
    </div>
   </Link>
  )
}

export default PostCard
