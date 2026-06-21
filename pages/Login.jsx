import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import Button from "../components/Button";
import Card from "../components/Card";
import Input from "../components/Input";
import {
  loginFailure,
  loginStart,
  loginSuccess,
  selectAuth,
} from "../redux/authSlice";
import { useAppDispatch, useAppSelector } from "../hooks/useRedux";
import "../styles/pages/auth.scss";

function Login() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { loading, error } = useAppSelector(selectAuth);
  const [formState, setFormState] = useState({ email: "", password: "" });

  const handleSubmit = (event) => {
    event.preventDefault();
    dispatch(loginStart());

    if (!formState.email || !formState.password) {
      dispatch(loginFailure("Enter email and password."));
      return;
    }

    dispatch(
      loginSuccess({
        name: "Alex Johnson",
        email: formState.email,
        memberSince: "January 2025",
        goalCalories: 2200,
        goalWeight: 75,
        currentWeight: 78.5,
        height: 178,
        age: 28,
      }),
    );
    navigate("/dashboard");
  };

  return (
    <div className="page page--centered">
      <Card className="auth">
        <div className="auth__header">
          <h1>Welcome Back</h1>
          <p>Sign in to continue tracking your fitness journey.</p>
        </div>

        <form className="auth__form" onSubmit={handleSubmit}>
          <Input
            label="Email"
            type="email"
            placeholder="you@example.com"
            value={formState.email}
            onChange={(event) =>
              setFormState((current) => ({
                ...current,
                email: event.target.value,
              }))
            }
          />
          <Input
            label="Password"
            type="password"
            placeholder="••••••••"
            value={formState.password}
            onChange={(event) =>
              setFormState((current) => ({
                ...current,
                password: event.target.value,
              }))
            }
          />
          {error && <p className="auth__error">{error}</p>}
          <Button type="submit" className="auth__submit" disabled={loading}>
            {loading ? "Signing In..." : "Sign In"}
          </Button>
        </form>

        <p className="auth__footer">
          Don't have an account? <Link to="/register">Create one</Link>
        </p>
      </Card>
    </div>
  );
}

export default Login;
