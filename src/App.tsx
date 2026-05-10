
import './App.css'
import { Button } from './components/Button'
import { Card } from './components/Card'
import { PlusIcon } from './icons/PlusIcon'
import { ShareIcon } from './icons/ShareIcon'

function App() {
 
  return (
   <div className='p-5'>
    <div className='flex justify-end gap-2'>
      <Button variant='primary' text='Add Content' startIcon={<PlusIcon></PlusIcon>}></Button>
      <Button variant='secondary' text='Share Brain' startIcon={<ShareIcon></ShareIcon>}></Button>
</div>

<div className='flex gap-24'>
      <Card type='youtube' link='https://www.youtube.com/watch?v=w-ZDaVnHGNw' title='The Libido issue'></Card>
      <Card type='twitter' link='https://x.com/PopBase/status/2052765664717181042' title='The Libido issue'></Card>
</div>
   </div>
  )
}

export default App
