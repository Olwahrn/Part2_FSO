const Notification = ({ msg, error }) => {
  if (!msg) return null

  const style = {
    color: error ? "red" : "green",
    border: "1px solid",
    padding: 10,
    marginBottom: 10,
    borderRadius: 4,
    background: "#eee",
  }

  return <div style={style}>{msg}</div>
}

export default Notification
