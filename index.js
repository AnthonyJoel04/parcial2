const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

let users = [
  {
    id: 1,
    name: "Juan Pérez",
    phone: "3001234567",
    email: "juan@example.com",
    address: "Calle 123 #45-67",
    age: 25,
    photoUrl: "https://randomuser.me/api/portraits/men/10.jpg"
  },
  {
    id: 2,
    name: "Laura Gómez",
    phone: "3019876543",
    email: "laura@example.com",
    address: "Carrera 10 #23-45",
    age: 28,
    photoUrl: "https://randomuser.me/api/portraits/women/11.jpg"
  }
];

app.get('/users', (req, res) => {
  res.json({
    success: true,
    users: users
  });
});

app.get('/users/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const user = users.find(u => u.id === id);

  if (user) {
    res.json({
      message: "user found",
      success: true,
      user: user
    });
  } else {
    res.json({
      message: `user for id = ${id} not found`,
      success: false
    });
  }
});

app.post('/users', (req, res) => {
  const newUser = req.body;
  newUser.id = users.length + 1;
  users.unshift(newUser);

  res.json({
    message: "new user created",
    success: true,
    user: newUser
  });
});


app.get('/', (req, res) => {
  res.send('<h1> <center>Api de usuarios funcionando correctamente </center></h1><p>Prueba <a href="/users">/users</a></p>');
});

app.listen(PORT, () => {
  console.log(` Servidor corriendo en http://localhost:${PORT}`);
});