import { Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './pages/Home/Home'
import Navbar from './pages/Navbar/Navbar'
import ProjectDetails from './ProjectDetails/ProjectDetails'
import IssueDetails from './pages/IssueDetails/IssueDetails'
import Subscription from './pages/Subscription/Subscription'
import Auth from './pages/Auth/Auth'
import { useDispatch, useSelector } from 'react-redux'
import { useEffect } from 'react'
import { getUser } from './Redux/Auth/Action'
import { fetchProjects } from './Redux/Project/Action'
import UpgradeSuccess from './pages/Subscription/UpgradeSuccess' 
import DeveloperIntro from './pages/Intro/DeveloperIntro'
import AcceptInvitation from './pages/Project/AcceptInvitation'

function App() {

  const dispatch = useDispatch();


  const { auth } = useSelector(store => store)

  useEffect(() => {
    dispatch(getUser())
    dispatch(fetchProjects({}))
  }, [auth.jwt])

  console.log(auth)

  return (
    <>
      {
        auth.user ? <div>
          <Navbar />
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/project/:id' element={<ProjectDetails />} />
            <Route path='/project/:projectId/issue/:issueId' element={<IssueDetails />} />
            <Route path='/upgrade_plan' element={<Subscription />} />
            <Route path='/upgrade/success' element={<UpgradeSuccess/>} /> 
            <Route path='/accept_invitation' element={<AcceptInvitation/>} />        
            <Route path='/developer/intro' element={<DeveloperIntro/>} />        
  

          </Routes>
        </div> : <Auth />
      }
    </>
  )
}


export default App
