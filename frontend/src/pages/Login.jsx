import "./Login.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  async function handleLogin(event) {
    event.preventDefault();

    if (loading) return;

    setLoading(true);
    setMessage("");

    try {
      const response = await fetch("/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email: email,
          password: password
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Login failed");
      }

      localStorage.setItem("token", data.token);

      setMessage("Login successful!");
      sessionStorage.setItem("showLoginCelebration", "true");
      navigate("/home");

    } catch (error) {
    setMessage(error.message);
    } finally {
    setLoading(false);
}
  }

  return (
    <div className="login-page">
    <div className="login-box">
      <h1>Login</h1>

      <p>
        Add, delete and edit habits. Get stars and
        unlock adorable pets!
      </p>

      <form onSubmit={handleLogin}>
        <label htmlFor="correct_name">Email/Username</label>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px" fill="#ff0000"><path d="M4.5,12.13q-1.05,0-1.78-0.73Q2,10.68 2,9.63Q2,8.57 2.73,7.85Q3.45,7.13 4.5,7.13T6.28,7.85T7,9.63T6.28,11.4Q5.55,12.13 4.5,12.13ZM7.23,7.4Q6.5,6.68 6.5,5.63T7.23,3.85Q7.95,3.13 9,3.13t1.78,0.72T11.5,5.63T10.78,7.4Q10.05,8.13 9,8.13T7.23,7.4Zm6,0Q12.5,6.68 12.5,5.63t0.73-1.78Q13.95,3.13 15,3.13t1.78,0.72T17.5,5.63T16.78,7.4Q16.05,8.13 15,8.13T13.23,7.4Zm6.27,4.73q-1.05,0-1.77-0.73Q17,10.68 17,9.63q0-1.05 0.73-1.78q0.72-0.72 1.77-0.72t1.78,0.72T22,9.63T21.28,11.4q-0.73,0.73-1.78,0.73Zm-12.85,10q-1.13,0-1.89-0.86T4,19.23q0-1.3 0.89-2.28q0.89-0.97 1.76-1.92q0.72-0.78 1.25-1.69q0.53-0.91 1.25-1.71q0.55-0.65 1.28-1.08q0.72-0.42 1.57-0.42t1.58,0.4q0.72,0.4 1.28,1.05q0.7,0.8 1.24,1.72q0.54,0.93 1.26,1.73q0.88,0.95 1.76,1.92Q20,17.93 20,19.23q0,1.17-0.76,2.04t-1.89,0.86q-1.35,0-2.68-0.23Q13.35,21.68 12,21.68T9.33,21.9Q8,22.13 6.65,22.13Z"/></svg>
        <input
          id="correct_name"
          type="email"
          placeholder="eg: user@name"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />

        <label htmlFor="correct_password">Password</label>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px" fill="#ff0000"><path d="M11,12q-1.65,0-2.82-1.18T7,8T8.18,5.18T11,4t2.83,1.18T15,8t-1.17,2.82T11,12Zm0-2q0.83,0 1.41-0.59T13,8T12.41,6.59T11,6Q10.18,6 9.59,6.59Q9,7.18 9,8T9.59,9.41T11,10ZM22.1,23.5l-3.2-3.2q-0.53,0.3-1.13,0.5T16.5,21q-1.88,0-3.19-1.31T12,16.5t1.31-3.19T16.5,12t3.19,1.31T21,16.5q0,0.68-0.2,1.27q-0.2,0.6-0.5,1.13l3.2,3.2l-1.4,1.4Zm-3.82-5.23Q19,17.55 19,16.5t-0.72-1.78T16.5,14t-1.77,0.72T14,16.5t0.73,1.77T16.5,19t1.78-0.73ZM3,20V17.23q0-0.85 0.43-1.58t1.18-1.1q1.27-0.65 2.88-1.1T11.03,13q-0.3,0.45-0.51,0.96q-0.21,0.51-0.34,1.06q-1.5,0.13-2.68,0.51q-1.17,0.39-1.97,0.81q-0.25,0.13-0.39,0.36T5,17.23V18h5.18q0.13,0.55 0.34,1.05T11.03,20H3ZM11,8ZM10.18,18Z"/></svg>
        <input
          id="correct_password"
          type="password"
          placeholder="eg: aaaaaaaa"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
        />

        <button type="submit" id="login" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>

      <button
      type="button"
       id="sign_up"
       disabled={loading}
        onClick={() => navigate("/register")}
        >
       Sign Up
    </button>

      <p id="message">{message}</p>
    </div>
  </div>
  );
}

export default Login;
