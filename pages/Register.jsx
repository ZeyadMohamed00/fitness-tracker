import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import Button from "../components/Button";
import Card from "../components/Card";
import Input from "../components/Input";
import { loginSuccess } from "../redux/authSlice";
import { useAppDispatch } from "../hooks/useRedux";
import "../styles/pages/auth.scss";

function Register() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!formState.name || !formState.email || !formState.password) {
      return;
    }

    dispatch(
      loginSuccess({
        name: formState.name,
        email: formState.email,
        memberSince: "Today",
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
          <h1>Create Account</h1>
          <p>Start your fitness journey with FitTrack today.</p>
        </div>

        <form className="auth__form" onSubmit={handleSubmit}>
          <Input
            label="Full Name"
            placeholder="John Doe"
            value={formState.name}
            onChange={(event) =>
              setFormState((current) => ({
                ...current,
                name: event.target.value,
              }))
            }
          />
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
          <Input
            label="Confirm Password"
            type="password"
            placeholder="••••••••"
            value={formState.confirmPassword}
            onChange={(event) =>
              setFormState((current) => ({
                ...current,
                confirmPassword: event.target.value,
              }))
            }
          />
          <Button type="submit" className="auth__submit">
            Create Account
          </Button>
        </form>

        <p className="auth__footer">
          Already have an account? <Link to="/login">Sign in</Link>
        </p>
      </Card>
    </div>
  );
}

export default Register;
