import { Link } from "react-router-dom";
import "../css/regis.css";

const Signin = () => {
  return (
    <div className="container">
    <div className="left">
      <img src="images/40631f1f88afd259a6648ec6861f70e56c86925a.png" alt="Logo Gerobak" />
      <h1>RungJa</h1>
    </div>

    <div className="right">
      <div className="form-box">
        <h2>Sign In</h2>
        <form>
          <input type="email" placeholder="Email" required />
          <input type="text" placeholder="Username" required />
          <p>Belum punya akun?<a href=""> <Link to="/signup">Sign Up</Link></a></p>
          <button><Link to="/" type="submit">Sign In</Link></button>
        </form>
      </div>
    </div>
  </div>
  )
}

export default Signin
