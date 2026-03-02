import { useEffect, useState } from 'react';

function App() {
  const [tasks, setTasks] = useState([]);
  const [page, setPage] = useState("home");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch('http://localhost:5035/api/tasks')
      .then(res => res.json())
      .then(data => setTasks(data))
      .catch(err => console.error("Backend not running?", err));
  }, []);

function handleSignup(event) {
  event.preventDefault();

  fetch('http://localhost:5035/api/users/signup', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      name: name,
      email: email,
      password: password,
      confirmation: confirmation
    })
  })
  .then(response => {
    if (!response.ok) {
      return response.text().then(text => { throw new Error(text); });
    }
    return response.json();
  })
  .then(data => {
    setMessage("Account created successfully!");
  })
  .catch(error => {
    setMessage(error.message);
  });
}

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>

      <nav>
        <ul>
          <li><a href="#" onClick={() => setPage("home")}>Home</a></li>
          <li><a href="#" onClick={() => setPage("signup")}>Sign Up</a></li>
        </ul>
      </nav>

      {page === "home" && (
        <>
          <h1>Welcome to My App</h1>
          <p>This is the home page of my web application.</p>

          <img 
            src="/cat.jpg" 
            alt="Home" 
            style={{ width: "300px", marginBottom: "20px" }}
          />

          <h2>My Tasks</h2>
          <ul>
            {tasks.map(task => (
              <li key={task.id}>
                {task.title} {task.isCompleted ? '✅' : '⏳'}
              </li>
            ))}
          </ul>
        </>
      )}

      {page === "signup" && (
        <>
          <h1>Sign Up</h1>

          <form onSubmit={handleSignup}>
            <div>
              <label>Name</label><br/>
              <input type="text" onChange={(e) => setName(e.target.value)} />
            </div>

            <div>
              <label>Email</label><br/>
              <input type="email" onChange={(e) => setEmail(e.target.value)} />
            </div>

            <div>
              <label>Password</label><br/>
              <input type="password" onChange={(e) => setPassword(e.target.value)} />
            </div>

            <div>
              <label>Confirmation</label><br/>
              <input type="password" onChange={(e) => setConfirmation(e.target.value)} />
            </div>

            <button type="submit">Create my Account</button>
          </form>

          <p>{message}</p>
        </>
      )}

    </div>
  );
}

export default App;