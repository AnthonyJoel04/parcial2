import { useEffect, useState } from 'react'
import axios from 'axios'

function App() {
  const [users, setUsers] = useState([])

  useEffect(() => {
    axios.get('http://localhost:3000/users')
      .then(response => {
        setUsers(response.data.users)
      })
      .catch(error => {
        console.error("❌ Error al obtener los usuarios:", error)
      })
  }, [])

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>👥 Lista de Usuarios</h1>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
        {users.map(user => (
          <div key={user.id} style={{
            border: "1px solid #ccc",
            borderRadius: "10px",
            padding: "15px",
            width: "220px",
            textAlign: "center",
            boxShadow: "0px 2px 5px rgba(0,0,0,0.1)"
          }}>
            <img
              src={user.photoUrl}
              alt={user.name}
              style={{ width: "100px", height: "100px", borderRadius: "50%" }}
            />
            <h3>{user.name}</h3>
            <p>📞 {user.phone}</p>
            <p>📧 {user.email}</p>
            <p>🏠 {user.address}</p>
            <p>🎂 {user.age} años</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App
