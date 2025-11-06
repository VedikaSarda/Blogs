import {Logo, Logoutbtn} from "../index.js"

import { Link } from "react-router-dom"
import Container from "../../Container/Container.jsx"
import { useSelector } from "react-redux"
import { useNavigate } from "react-router-dom"
const Header = () => {
  const status = useSelector((state) => state.auth.status)
  const navigate = useNavigate()
  const navItems =[
    {name:'Home', slug:"/", active: true },
    {name: 'login', slug:"/login", active: !status},
    {name: 'signup', slug:"/signup", active: !status},
    {name: 'allposts', slug:"/allposts", active: status},
    {name: "addpost", slug: '/addpost', active: status}

  ]
  return (
   <header className='py-3 shadow bg-gray-500'>
      <Container>
        <nav className='flex'>
          <div className='mr-4'>
            <Link to='/'>
              <Logo width='70px'   />

              </Link>
          </div>
          <ul className='flex ml-auto'>
            {navItems.map((item) => 
            item.active ? (
              <li key={item.name}>
                <button
                onClick={() => navigate(item.slug)}
                className='inline-bock px-6 py-2 duration-200 hover:bg-blue-100 rounded-full'
                >{item.name}</button>
              </li>
            ) : null
            )}
            {status && (
              <li>
                <Logoutbtn />
              </li>
            )}
          </ul>
        </nav>
        </Container>
    </header>
  )
}

export default Header
