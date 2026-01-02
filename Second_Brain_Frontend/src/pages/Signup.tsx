import { useRef, useState } from "react";
import { Input } from "../components/Input";
import { Button } from "../components/ui/Button";
import axios from "axios";
import { Logo } from "../icons/Logo";
import { useNavigate } from "react-router-dom";

export function Signup() {
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);
  const navigate = useNavigate();

  const usernameRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);

  async function signup() {
    const username = usernameRef.current?.value;
    const password = passwordRef.current?.value;

    try {
      const res = await axios.post("http://localhost:3000/api/v1/signup", {
        username,
        password,
      });
      setMessage(res.data.message);
      setIsError(false);
      setTimeout(() => {
        navigate("/signin");
      }, 3000);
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
          Sign Up
        </h1>
        <Input ref={usernameRef} placeholder="Username" />
        <Input type="password" ref={passwordRef} placeholder="Password" />
        {message && (
          <div className="w-[340px] flex justify-center">
            <h1 className="text-red-400">{message}</h1>
          </div>
        )}
        <Button
          variant="primary"
          size="md"
          text="Signup"
          loading={false}
          onClick={signup}
        />
      </div>
    </div>
  );
}
