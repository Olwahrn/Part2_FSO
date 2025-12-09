import { useState, useEffect } from "react"
import axios from "axios"

const Country = ({ c }) => {
  const langs = c.languages ? Object.values(c.languages) : []
  const capital = c.capital?.[0] || ""
  return (
    <div>
      <h2>{c.name.common}</h2>
      <div>capital {capital}</div>
      <div>area {c.area}</div>
      <h3>languages:</h3>
      <ul>
        {langs.map(l => <li key={l}>{l}</li>)}
      </ul>
      <img src={c.flags.svg} width="150"/>
      {capital && <Weather city={capital} />}
    </div>
  )
}

const Weather = ({ city }) => {
  const [data, setData] = useState(null)
  const api = import.meta.env.VITE_SOME_KEY

  useEffect(()=>{
    if(!api) return
    axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${api}`)
    .then(r=>setData(r.data))
  },[city])

  if(!data) return <p>loading weather...</p>

  return (
    <div>
      <h3>Weather in {city}</h3>
      <p>temp {data.main.temp} °C</p>
      <img src={`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`} />
      <p>wind {data.wind.speed} m/s</p>
    </div>
  )
}

const App = () => {
  const [all, setAll] = useState([])
  const [find, setFind] = useState("")

  useEffect(()=>{
    axios.get("https://studies.cs.helsinki.fi/restcountries/api/all")
    .then(r=>setAll(r.data))
  },[])

  const shown = all.filter(c=>
    c.name.common.toLowerCase().includes(find.toLowerCase())
  )

  return (
    <div>
      find countries <input value={find} onChange={e=>setFind(e.target.value)}/>
      {shown.length>10 && <p>too many matches</p>}
      {shown.length>1 && shown.length<=10 && shown.map(c=>
        <div key={c.cca3}>{c.name.common} <button onClick={()=>setFind(c.name.common)}>show</button></div>
      )}
      {shown.length===1 && <Country c={shown[0]}/>}
    </div>
  )
}

export default App
