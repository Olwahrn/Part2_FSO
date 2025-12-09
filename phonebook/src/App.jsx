import { useState, useEffect } from 'react'
import PersonForm from './components/PersonForm'
import Persons from './components/Persons'
import Notification from './components/Notification'
import personService from './services/persons'
import Filter from './components/Filter'


const App = () => {
  const [persons, setPersons] = useState([])
  const [newName, setNewName] = useState("")
  const [newNum, setNewNum] = useState("")
  const [filter, setFilter] = useState("")
  const [notify, setNotify] = useState({msg:null, error:false})

  useEffect(() => {
    personService.getAll().then(data => setPersons(data))
  }, [])

  const showMsg = (msg, error=false) => {
    setNotify({msg,error})
    setTimeout(() => setNotify({msg:null,error:false}),3000)
  }

  const addPerson = (e) => {
    e.preventDefault()
    const exist = persons.find(p => p.name === newName)

    if (exist) {
      if (window.confirm(`Replace number for ${newName}?`)) {
        const updated = {...exist, number:newNum}
        personService.update(exist.id, updated)
        .then(r => {
          setPersons(persons.map(p => p.id !== exist.id ? p : r))
          showMsg(`updated ${newName}`)
        })
        .catch(() => {
          showMsg(`information of ${newName} removed`, true)
          setPersons(persons.filter(p => p.id !== exist.id))
        })
      }
      return
    }

    const newPerson = { name:newName, number:newNum }
    personService.create(newPerson).then(r => {
      setPersons(persons.concat(r))
      showMsg(`added ${newName}`)
    })
    setNewName("")
    setNewNum("")
  }

  const del = id => {
    const target = persons.find(p => p.id === id)
    if (target && window.confirm(`Delete ${target.name}?`)) {
      personService.remove(id)
      .then(() => {
        setPersons(persons.filter(p => p.id !== id))
        showMsg(`deleted ${target.name}`)
      })
      .catch(() => {
        showMsg(`info of ${target.name} not found`, true)
        setPersons(persons.filter(p => p.id !== id))
      })
    }
  }

  const peopleToShow = persons.filter(p => p.name.toLowerCase().includes(filter.toLowerCase()))

  return (
    <div>
      <h2>Phonebook</h2>
      <Notification msg={notify.msg} error={notify.error} />
      <Filter value={filter} onChange={e=>setFilter(e.target.value)} />
      <h3>Add new</h3>
      <PersonForm
        onSubmit={addPerson}
        name={newName}
        handleName={e=>setNewName(e.target.value)}
        number={newNum}
        handleNumber={e=>setNewNum(e.target.value)}
      />
      <h3>Numbers</h3>
      <Persons persons={peopleToShow} onDelete={del} />
    </div>
  )
}

export default App
