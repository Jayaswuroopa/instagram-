import React, { useState ,useEffect } from 'react'

function Suggestions() {

  const [profile,setProfile] = useState(null)
  const [suggestions,setSuggestions] = useState([])

  useEffect(()=>{
    fetch("http://localhost:4000/profile")
      .then(res => res.json())
      .then(data => setProfile(data))
      .catch(err => console.log(err))

    fetch("http://localhost:4000/suggestions")
      .then(res => res.json())
      .then(data => setSuggestions(data))
      .catch(err => console.log(err))

  },[])

  return (
    <div className="suggestions m-4">

      {/* Logged in user */}
      {profile ? (
        <div className="d-flex align-items-center mb-3">
          <img
            src={profile.profilePic}
            alt={profile.username}
            className="rounded-circle me-2"
            width="40"
          />
          <b>{profile.username}</b>
          <small className="ms-auto text-primary">Switch</small>
        </div>
      ) : (
        <p>Loading profile...</p>
      )}

      {/* Title */}
      <div className="d-flex mb-3">
        <p>Suggested for you</p>
        <b className="ms-auto">See All</b>
      </div>

      {/* Suggested users list */}
      {suggestions.length > 0 ? (
        suggestions.map(user => (
          <div key={user.id} className="d-flex align-items-center mb-2">
            <img
              src={user.profilePic}
              alt={user.username}
              className="rounded-circle me-2"
              width="35"
            />
            <b>{user.username}</b>
            <small className="ms-auto text-primary">Follow</small>
          </div>
        ))
      ) : (
        <p>Loading suggestions...</p>
      )}

    </div>
  )
}

export default Suggestions