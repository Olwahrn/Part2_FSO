const PersonForm = ({ onSubmit, name, handleName, number, handleNumber }) => {
  return (
    <form onSubmit={onSubmit}>
      <div>
        name: <input value={name} onChange={handleName} />
      </div>
      <div>
        number: <input value={number} onChange={handleNumber} />
      </div>
      <button type="submit">add</button>
    </form>
  )
}

export default PersonForm
