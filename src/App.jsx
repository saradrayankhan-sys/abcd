import React from 'react'

import Search from './component/Search'
import Slide from './component/Slide'
import Searchpage from './component/Searchpage'

const App = () => {
  return (
    <>
    <div className=" bg-slate-200 flex h-screen mx-auto">
      <Slide/>
      <Search/>
      
      </div>
      <Searchpage/>
    </>
  )
}

export default App
