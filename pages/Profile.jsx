import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import Button from "../components/Button";
import Card from "../components/Card";
import Input from "../components/Input";
import PageHeader from "../components/PageHeader";
import { logout, selectAuth, updateProfile } from "../redux/authSlice";
import { useAppDispatch, useAppSelector } from "../hooks/useRedux";
import "../styles/pages/profile.scss";

function Profile() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { user } = useAppSelector(selectAuth);
  const profile = useMemo(
    () =>
      user ?? {
        name: "Alex Johnson",
        email: "alex@example.com",
        memberSince: "January 2025",
        goalCalories: 2200,
        goalWeight: 75,
        currentWeight: 78.5,
        height: 178,
        age: 28,
      },
    [user],
  );
  const [formState, setFormState] = useState({
    name: profile.name,
    email: profile.email,
    age: profile.age,
    height: profile.height,
    goalCalories: profile.goalCalories,
    goalWeight: profile.goalWeight,
  });

  const handleChange = (field) => (event) => {
    const value = event.target.value;
    setFormState((current) => ({
      ...current,
      [field]: field === "name" || field === "email" ? value : Number(value),
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    dispatch(updateProfile(formState));
    navigate("/dashboard");
  };

  return (
    <div className="page">
      <PageHeader
        title="Profile"
        subtitle="Manage your account and fitness goals."
      />

      <div className="profile__layout">
        <Card className="profile__sidebar">
          <div className="profile__avatar">{profile.name.charAt(0)}</div>
          <h2>{profile.name}</h2>
          <p className="profile__email">{profile.email}</p>
          <p className="profile__member">Member since {profile.memberSince}</p>
          <div className="profile__metrics">
            <div className="profile__metric">
              <span>{profile.currentWeight} kg</span>
              <small>Current Weight</small>
            </div>
            <div className="profile__metric">
              <span>{profile.goalWeight} kg</span>
              <small>Goal Weight</small>
            </div>
          </div>
          <Button
            variant="secondary"
            onClick={() => {
              dispatch(logout());
              navigate("/login");
            }}
          >
            Sign Out
          </Button>
        </Card>

        <Card className="profile__form">
          <h3>Personal Information</h3>
          <form className="profile__fields" onSubmit={handleSubmit}>
            <Input
              label="Full Name"
              value={formState.name}
              onChange={handleChange("name")}
            />
            <Input
              label="Email"
              type="email"
              value={formState.email}
              onChange={handleChange("email")}
            />
            <div className="profile__row">
              <Input
                label="Age"
                type="number"
                value={formState.age}
                onChange={handleChange("age")}
              />
              <Input
                label="Height (cm)"
                type="number"
                value={formState.height}
                onChange={handleChange("height")}
              />
            </div>
            <h3>Fitness Goals</h3>
            <div className="profile__row">
              <Input
                label="Daily Calorie Goal"
                type="number"
                value={formState.goalCalories}
                onChange={handleChange("goalCalories")}
              />
              <Input
                label="Goal Weight (kg)"
                type="number"
                value={formState.goalWeight}
                onChange={handleChange("goalWeight")}
              />
            </div>
            <div className="profile__actions">
              <Button type="submit">Save Changes</Button>
              <Button
                variant="secondary"
                type="button"
                onClick={() =>
                  setFormState({
                    name: profile.name,
                    email: profile.email,
                    age: profile.age,
                    height: profile.height,
                    goalCalories: profile.goalCalories,
                    goalWeight: profile.goalWeight,
                  })
                }
              >
                Cancel
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
}

export default Profile;
