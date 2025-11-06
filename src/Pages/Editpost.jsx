import { useState, useEffect } from "react"
import {Container, Postform} from "../Components/index"
import dbAuthService from "../appwrite/dbAuth"
import { useNavigate, useParams } from "react-router-dom"

const Editpost = () => {
    const [post, setPost] = useState([])
    const {slug} = useParams()
    const navigate = useNavigate();

    useEffect(() => {
      if(slug){
        dbAuthService.getPost(slug)
        .then ((post) => {
            if(post) { 
            setPost(post)
            } else{
                navigate('/')
            }
        })

      }
    },[slug,navigate])
  return post ? (
    <div className="py-8">
  <Container>
    <Postform post={post} />
  </Container>
    </div>
  ) : null
}

export default Editpost
