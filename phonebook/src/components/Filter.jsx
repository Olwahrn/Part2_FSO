const Filter = ({ value, onChange }) => {
  return (
    <div>
      find: <input value={value} onChange={onChange} />
    </div>
  )
}

export default Filter
