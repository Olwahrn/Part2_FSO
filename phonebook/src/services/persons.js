import axios from 'axios'

const baseUrl = 'http://localhost:3001/persons'

const getAll = () => axios.get(baseUrl).then(r => r.data)
const create = newObj => axios.post(baseUrl, newObj).then(r => r.data)
const update = (id, updated) => axios.put(`${baseUrl}/${id}`, updated).then(r => r.data)
const remove = id => axios.delete(`${baseUrl}/${id}`)

export default { getAll, create, update, remove }
