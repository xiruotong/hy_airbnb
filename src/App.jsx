import React, { memo, Suspense} from 'react'
import {useRoutes } from 'react-router-dom'
import routes from './router'

import AppFooter from './components/app-footer'
import useScrollTop from './hooks/useScrollTop'
// import "./asserts/CSS/index.less"

const App = memo(() => {
  // const location = useLocation()
  // useEffect(() => {
  //   window.scrollTo(0, 0)
  // },[location.pathname])

  useScrollTop()

  return (
    
    <div className="app">
      <h2>666666666666666666</h2>
      <div className="header">
        {/* <AppHeader/> */}
      </div>
      <Suspense>
        <div className="page">
          {useRoutes(routes)}
        </div>
      </Suspense>
      
      <div className="footer">
        <AppFooter/>
      </div>
    </div>
    
  )
})

export default App