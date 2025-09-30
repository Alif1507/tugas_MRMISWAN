import { Link } from "react-router-dom";
import "../css/regis.css";

const Signup = () => {
  return (
    <div class="container">
    <div class="left">
      <img src="images/40631f1f88afd259a6648ec6861f70e56c86925a.png" alt="Logo Gerobak" />
      <h1>RungJa</h1>
    </div>

    <div class="right">
      <div class="form-box">
        <h2>Sign Up</h2>
        <form>
          <input type="email" placeholder="Email" required />
          <input type="text" placeholder="Username" required />
          <input type="password" placeholder="Password" required />
          <input type="password" placeholder="Confirm Password" required />
          <p>Sudah Punya Akun? <a href=""><Link to="/signin">Sign Up</Link></a></p>
          <button><Link to="/" type="submit">Sign In</Link></button>
        </form>
      </div>
    </div>
  </div>
  )
}

export default Signup
