import { useContext } from "react";
import { AuthContext } from "../AuthContext";

export default function Profile() {
  const { user } = useContext(AuthContext);
  return (
    <div className="card">
      <h2>Profile</h2>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Plan:</strong> Free</p>
    </div>
  );
}

