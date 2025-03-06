import React from 'react'
import { useNavigate } from 'react-router-dom'
export default function Header({ action }) {
    let navigate = useNavigate();
    function handleCancel() {
        navigate('/')
    }
  return (
      <>
          <div className="header">
          <button className='cancel' onClick={handleCancel}>Cancel</button>
          <h3>{action.name}</h3>
          <button className='done' disabled>Done</button>
          </div>
      </>
  )
}
