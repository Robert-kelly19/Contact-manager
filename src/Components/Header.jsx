import { ChevronLeft} from 'lucide-react';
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
          <button className='cancel' onClick={handleCancel}><ChevronLeft color='#45b6fe' size={35}/></button>
          <h3>{action.name}</h3>
          </div>
      </>
  )
}
