import React from 'react'

const User = ({name,age,skills}) => {
  return (
    <div>
        <h2>I am { name } and {age} year old</h2>
        <ol>
            {skills.map((s)=>(<li>{s}</li>))}
        </ol>
    </div>
  )
}

export default User