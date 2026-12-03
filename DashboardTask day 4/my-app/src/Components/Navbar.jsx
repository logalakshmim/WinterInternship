import Profile from "./Profile"
function Navbar({ userName }) {
  return (
    <Profile username={userName} />
  )
}

export default Navbar