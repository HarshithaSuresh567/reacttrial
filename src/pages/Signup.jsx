import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = async () => {
    await signup(email, password);
    navigate("/todos");
  };

  return (
    <div className="h-screen flex items-center justify-center">
      <div className="w-96 space-y-4 border p-6 rounded">
        <h2 className="text-xl font-bold">Signup</h2>

        <Input placeholder="Email" onChange={e => setEmail(e.target.value)} />
        <Input
          type="password"
          placeholder="Password"
          onChange={e => setPassword(e.target.value)}
        />

        <Button className="w-full" onClick={handleSignup}>
          Signup
        </Button>
      </div>
    </div>
  );
};

export default Signup;
