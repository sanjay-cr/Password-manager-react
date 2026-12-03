import './App.css'
import { useState } from 'react'
const App = () => {
  const [websiteName, setWebsiteName] = useState('')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [passwordsList, setPasswordsList] = useState([])
  const [searchInput, setSearchInput] = useState('')
  const [showPassword,setShowPassword]=useState(false)

  const onFormSubmit = (event) => {
    event.preventDefault()
    if(websiteName.trim()!=='' && username.trim()!=='' && password.trim()!==''){
      const newPassword = {
        id: Math.random(),
        websiteName,
        username,
        password
      }
      setPasswordsList([...passwordsList, newPassword])
      setWebsiteName('')
      setUsername('')
      setPassword('')
    }
  }
  const filteredPasswordList=passwordsList.filter((passwordItem)=> passwordItem.websiteName.toLowerCase().includes(searchInput.toLowerCase()))

  return (
    <div className="app-container">

      <div className="header">
          <h1>Password Manager</h1>
      </div>

      {/* Main Container */}
      <div className="main-container">

        <div className="passwords-form-section">
          <h3>Add New Password</h3>
            <form className="passwords-form" onSubmit={onFormSubmit}>
                <input type='text' required placeholder="Enter Website Name" value={websiteName} onChange={(e) => setWebsiteName(e.target.value)} />
                <input type='text' required placeholder="Enter Username" value={username} onChange={(e) => setUsername(e.target.value)} />
                <input type='password' required placeholder="Enter Password" value={password} onChange={(e) => setPassword(e.target.value)} />
                <button type="submit">Add</button>
            </form >
        </div>
        {/* Passwords Section */}

        <div className="passwords-section">
          <div className="passwords-header">
            <h3>Your Passwords  {passwordsList.length}</h3>
            <input type='text' placeholder='search' value={searchInput} onChange={(e) => setSearchInput(e.target.value)} />
          </div>
          <label className="show-password-toggle">
            <input type='checkbox' checked={showPassword} onChange={(e)=>setShowPassword(e.target.checked)} />
            Show passwords
          </label>
          <ul className="passwords-list">
            {
              filteredPasswordList.length===0 ? <li className="empty-state">No Password Found</li> :filteredPasswordList.map((passwordItem)=>(
                <li key={passwordItem.id}>
                  <p>Website: {passwordItem.websiteName}</p>
                  <p>Username: {passwordItem.username}</p>
                  <p>Password: {showPassword? passwordItem.password : '••••••••'}</p>
                  <button type="button" onClick={()=> setPasswordsList(passwordsList.filter((item) => item.id !== passwordItem.id))}>Delete</button>
                </li>
              ))
            }
          </ul>
        </div>

      </div>

    </div>
  )
}

export default App