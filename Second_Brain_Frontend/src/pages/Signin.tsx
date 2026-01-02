import { useRef, useState } from "react";
import { Input } from "../components/Input";
import { Button } from "../components/ui/Button";
import axios from "axios";
import { BACKEND_URL } from "../config";
import { Navigate, useNavigate } from "react-router-dom";
import { Logo } from "../icons/Logo";

export function Signin() {
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  const usernameRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  async function signin() {
    const username = usernameRef.current?.value;
    const password = passwordRef.current?.value;
    try {
      const response = await axios.post(BACKEND_URL + "/api/v1/signin", {
        username,
        password,
      });
      const jwt = response.data.token;
      setMessage(response.data.message);
      setIsError(false);
      localStorage.setItem("token", jwt);
      navigate("/dashboard");
    } catch (err: any) {
      setMessage(err.response.data.message);
      setIsError(true);
    }
  }

  return (
    <div className=" bg-gray-200 h-screen w-screen flex justify-center items-center">
      <div className=" bg-white p-10 gap-4 py-12 flex flex-col rounded-md">
        <div className="text-purple-500 flex justify-center items-center ">
          <Logo size="3xl" />
          <h1 className="text-6xl mt-2 font-bebas"> Second Brain</h1>
        </div>
        <h1 className="text-purple-400 flex justify-center text-3xl mt-2 font-bebas">
          Sign In
        </h1>
        <Input ref={usernameRef} placeholder="Username" />
        <Input ref={passwordRef} placeholder="Password" type="password" />
        {message && (
          <div className="w-[340px] flex justify-center">
            <h1 className="text-red-400">{message}</h1>
          </div>
        )}
        <Button
          variant="primary"
          size="md"
          text="Signin"
          loading={false}
          onClick={signin}
        />
      </div>
    </div>
  );
}
