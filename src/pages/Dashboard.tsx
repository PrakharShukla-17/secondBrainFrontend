
import { useState } from 'react'
import '../App.css'
import { Button } from '../components/Button'
import { Card } from '../components/Card'
import { CreateContentModal } from '../components/CreateContentModal'
import { PlusIcon } from '../icons/PlusIcon'
import { ShareIcon } from '../icons/ShareIcon'
import { Sidebar } from '../components/Sidebar'

export function DashBoard() {
 const [modalOpen,setModalOpen]=useState(false);
  return (
   <div>
       {/* SideBar */}

       <Sidebar></Sidebar>


       {/* Main DashBoard */}
       <div className='ml-64 p-5 bg-slate-200 h-screen'>
    <CreateContentModal open={modalOpen} onClose={()=>{
      setModalOpen(false)
    }}></CreateContentModal>
    <div className='flex justify-end gap-2'>
      <Button onClick={()=>{
        setModalOpen(true);
      }} variant='primary' text='Add Content' startIcon={<PlusIcon></PlusIcon>}></Button>
      <Button variant='secondary' text='Share Brain' startIcon={<ShareIcon></ShareIcon>}></Button>
</div>

<div className='flex gap-24'>
      <Card type='youtube' link='https://www.youtube.com/watch?v=w-ZDaVnHGNw' title='The Libido issue'></Card>
      <Card type='twitter' link='https://x.com/PopBase/status/2052765664717181042' title='The Libido issue'></Card>
</div>
   </div>
   </div>
  )
}


