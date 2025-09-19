import { useState } from 'react'
import './App.css'
import UploadBtn from './components/UploadBtn'
import DisplayFiles from './components/DisplayFiles'

function App() {

  return (
    <>
      <div>
        <h1>Upload file</h1>
        <UploadBtn />
        <DisplayFiles />
      </div>
    </>
  )
}

export default App
