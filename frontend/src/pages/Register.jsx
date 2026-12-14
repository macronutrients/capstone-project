
import { useState } from "react";
import { useNavigate, Link} from "react-router-dom";
import "./Register.css";


function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [message, setMessage] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [confirmError, setConfirmError] = useState("");

  const navigate = useNavigate();

  async function handleRegister(event) {
    event.preventDefault();

    setMessage("");
    setPasswordError("");
    setConfirmError("");

    const tooShort = password.length < 8;
    const mismatch = password !== confirm;

    if (tooShort) {
      setPasswordError("Your password must have at least 8 characters");
    }

    if (mismatch) {
      setConfirmError("Make sure your passwords match");
    }

    if (tooShort || mismatch) {
      return;
    }

    try {
      const response = await fetch("/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email: email,
          password: password
        })
      });

      const responseText = await response.text();

let data = {};

if (responseText) {
  try {
    data = JSON.parse(responseText);
  } catch {
    throw new Error(
      `Server returned invalid JSON (HTTP ${response.status})`
    );
  }
}

if (!response.ok) {
  throw new Error(
    data.message || `Registration failed (HTTP ${response.status})`
  );
}

if (!responseText) {
  throw new Error(
    `Server returned an empty response (HTTP ${response.status})`
  );
}

      navigate("/");

    } catch (error) {
      setMessage(error.message);
    }
  }

  return (
    <div className="register-page">
      <h1 className="track">HABIT TRACKER</h1>

      <div id="main">
        <div id="reg">
          <h1>Registration</h1>
        </div>

        <p>
          Add, delete and edit habits. Get stars and
          unlock adorable pets!
        </p>

        <form onSubmit={handleRegister}>
          <label htmlFor="username">Email/Username</label>
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px" fill="#ff0000"><path d="M4.5,12.13q-1.05,0-1.78-0.73Q2,10.68 2,9.63Q2,8.57 2.73,7.85Q3.45,7.13 4.5,7.13T6.28,7.85T7,9.63T6.28,11.4Q5.55,12.13 4.5,12.13ZM7.23,7.4Q6.5,6.68 6.5,5.63T7.23,3.85Q7.95,3.13 9,3.13t1.78,0.72T11.5,5.63T10.78,7.4Q10.05,8.13 9,8.13T7.23,7.4Zm6,0Q12.5,6.68 12.5,5.63t0.73-1.78Q13.95,3.13 15,3.13t1.78,0.72T17.5,5.63T16.78,7.4Q16.05,8.13 15,8.13T13.23,7.4Zm6.27,4.73q-1.05,0-1.77-0.73Q17,10.68 17,9.63q0-1.05 0.73-1.78q0.72-0.72 1.77-0.72t1.78,0.72T22,9.63T21.28,11.4q-0.73,0.73-1.78,0.73Zm-12.85,10q-1.13,0-1.89-0.86T4,19.23q0-1.3 0.89-2.28q0.89-0.97 1.76-1.92q0.72-0.78 1.25-1.69q0.53-0.91 1.25-1.71q0.55-0.65 1.28-1.08q0.72-0.42 1.57-0.42t1.58,0.4q0.72,0.4 1.28,1.05q0.7,0.8 1.24,1.72q0.54,0.93 1.26,1.73q0.88,0.95 1.76,1.92Q20,17.93 20,19.23q0,1.17-0.76,2.04t-1.89,0.86q-1.35,0-2.68-0.23Q13.35,21.68 12,21.68T9.33,21.9Q8,22.13 6.65,22.13Z"/></svg>
          <input
            type="email"
            id="username"
            className="username"
            placeholder="Enter email/username (form _@_)"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
          <p id="output">{message}</p>

          <label htmlFor="password">Password</label>
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px" fill="#ff0000"><path d="M11,12q-1.65,0-2.82-1.18T7,8T8.18,5.18T11,4t2.83,1.18T15,8t-1.17,2.82T11,12Zm0-2q0.83,0 1.41-0.59T13,8T12.41,6.59T11,6Q10.18,6 9.59,6.59Q9,7.18 9,8T9.59,9.41T11,10ZM22.1,23.5l-3.2-3.2q-0.53,0.3-1.13,0.5T16.5,21q-1.88,0-3.19-1.31T12,16.5t1.31-3.19T16.5,12t3.19,1.31T21,16.5q0,0.68-0.2,1.27q-0.2,0.6-0.5,1.13l3.2,3.2l-1.4,1.4Zm-3.82-5.23Q19,17.55 19,16.5t-0.72-1.78T16.5,14t-1.77,0.72T14,16.5t0.73,1.77T16.5,19t1.78-0.73ZM3,20V17.23q0-0.85 0.43-1.58t1.18-1.1q1.27-0.65 2.88-1.1T11.03,13q-0.3,0.45-0.51,0.96q-0.21,0.51-0.34,1.06q-1.5,0.13-2.68,0.51q-1.17,0.39-1.97,0.81q-0.25,0.13-0.39,0.36T5,17.23V18h5.18q0.13,0.55 0.34,1.05T11.03,20H3ZM11,8ZM10.18,18Z"/></svg>
          <input
            type="password"
            id="password"
            className="password"
            placeholder="Create a password (at least 8 characters)"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
          <p id="hidden">{passwordError}</p>

          <label htmlFor="confirm">Confirm Password</label>
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px" fill="#ff0000"><path d="M2,23V21H22v2H2Zm2-3V14q-0.82-1.35-1.27-2.86T2.28,8.05q0-1.53 0.39-3q0.39-1.48 0.91-2.9q0.2-0.52 0.65-0.84T5.23,1Q6,1 6.55,1.52T7,2.77L6.73,5.05Q6.58,6.25 6.94,7.32T8.03,9.21t1.75,1.3T12,11q1.5,0 3.01,0.31t2.64,0.89t1.74,1.46T20,15.85V20H4Zm2-2H18V15.85q0-0.6-0.3-1.06t-0.85-0.74q-1.03-0.5-2.38-0.78T12,13q-1.65,0-3.06-0.68q-1.41-0.68-2.4-1.81T5.05,7.89T4.75,4.8Q4.5,5.55 4.39,6.4T4.28,8.05q0,1.45 0.51,2.79Q5.3,12.18 6,13.45V18ZM9.18,8.82Q8,7.65 8,6T9.18,3.17T12,2t2.83,1.17T16,6T14.83,8.82T12,10T9.18,8.82Zm4.24-1.41Q14,6.82 14,6T13.41,4.59T12,4T10.59,4.59Q10,5.18 10,6t0.59,1.41T12,8t1.41-0.59ZM8,20V19.08Q8,17.4 9.16,16.2T12,15h4v2H12q-0.85,0-1.42,0.61T10,19.08V20H8Zm4-2ZM12,6Z"/></svg>
          <input
            type="password"
            id="confirm"
            className="confirm"
            placeholder="Confirm password (same as above)"
            value={confirm}
            onChange={(event) => setConfirm(event.target.value)}
            required
          />
          <p id="repeated">{confirmError}</p>

          <button type="submit" id="con">
            Finish Registration
          </button>
          <Link to="/" className="login-link">Already Have An Account?</Link>
        </form>
      </div>
    </div>
  );
}

export default Register;
