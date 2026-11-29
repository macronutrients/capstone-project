
import './PetCollection.css'
import {useEffect, useState} from 'react'
import { useNavigate } from 'react-router-dom'
import Sidebar from '../components/Sidebar'

function PetCollection() {
const navigate = useNavigate()
const token = localStorage.getItem('token')

const [collection, setCollection] = useState([])
const [loading, setLoading] = useState(Boolean(token))
const [error, setError] = useState('')
const [selecting, setSelecting] = useState(false)

useEffect(() => {
  if (!token) return
  const controller = new AbortController()
async function loadCollection(){
  try { const userResponse = await fetch ('http://localhost:3000/auth/me',
    {headers: {Authorization: `Bearer ${token}` }, 
  signal: controller.signal, 
}
  )
if (!userResponse.ok){
  throw new Error('Could not load your account. Try loggin in again.')
} 

const user = await userResponse.json()
const response = await fetch(
  `http://localhost:3000/pets/collection/${user.id}`,
{
  headers:{Authorization: `Bearer ${token}`}, signal: controller.signal,
},)

if(!response.ok){
  throw new Error("could not load your pet collection.")
}

const data = await response.json()

if(!Array.isArray(data)){
  throw new Error('The server returned an invalid collection.')

}
setCollection(data)
} catch (error){
  if(!controller.signal.aborted){
    setError(error.message)
  }
} finally {
  if(!controller.signal.aborted){
    setLoading(false)
  }
  }
}

loadCollection()
return () => controller.abort()}, [token])
async function selectPet(petId){
  setSelecting(true)
  setError("")

  try { 
  const response = await fetch(
    `http://localhost:3000/pets/${petId}/select`,
 {
  method: "PATCH", headers: {Authorization: `Bearer ${token}` },
 }, )
if(!response.ok){
  throw new Error('Could not select that pet.')
}

navigate('/home')
  } catch (error){
    setError(error.message)
  }finally{
    setSelecting(false)
  }
}


  return (
    <div className='pet-collection-page'>
      <Sidebar />

      <main className='pet-collection-content'>
         <h1>Choose a pet</h1>

  {loading && <p role='status'>Loading your pets...</p>}
    {error && <p role="alert">{error}</p>}

    {token && !loading && !error && collection.length === 0 && (
      <p>You do not own any pets yet. Visit the Shop to unlock one.</p>
    )}
    {!token && <p>Please log in to view your pet collection.</p>}
  <ul className="guest-pet-grid"> {token && (
    collection.map((entry) => (
      <li className="guest-pet-card" key={entry.id}>
      <img src={entry.pet.imageUrl} 
      alt ={entry.pet.name || entry.pet.apiPetId}/>
      <span>{entry.pet.name || entry.pet.apiPetId}</span>
      <button 
      type="button"
      onClick={() => selectPet(entry.petId)}
      disabled={selecting}>
        select
        </button>
        </li>
    ))
  )}
      </ul>
      </main>
    </div>
  )
}

export default PetCollection
