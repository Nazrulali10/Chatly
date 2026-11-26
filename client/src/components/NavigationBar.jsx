import { LogOut, UserRoundPen } from "lucide-react";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";
import BASE_URL from "../config";
export default function NavigationBar({
  setauthUser,
  setsocket,
  socket,
  setisLoggingOut,
}) {
  const handleLogout = async () => {
    try {
      setisLoggingOut(true);
      const response = await fetch(`${BASE_URL}/user/logout`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-type": "application/json" },
      });
      const result = await response.json();
      console.log(result);
      toast.success(result.message);
      setauthUser(null)(socket && socket.disconnect());
      setsocket(null);
    } catch (error) {
      console.log(error);
    } finally {
      setisLoggingOut(false);
    }
  };
  return (
    <div className="flex  bg-zinc-900 h-20 w-full items-center justify-between px-4 md:px-30 border-b border-b-zinc-800">
      <Link to="/">
        <h1 className="righteous-regular text-transparent bg-gradient-to-br from-amber-300 via-amber-400 to-amber-500 text-2xl bg-clip-text font-bold">
          <strong>Chatly</strong>
        </h1>
      </Link>
      <div className=" flex gap-2 md:gap-6">
        <Link
          className="flex gap-2 justify-center items-center text-gray-400 text-sm hover:text-amber-500 duration-300 cursor-pointer bg-zinc-800 rounded-full w-24 md:w-28 py-2"
          to={"/profile"}
        >
          Profile <UserRoundPen className=" duration-300 " size={16} />
        </Link>
        <button
          className="flex gap-2 py-2 text-sm justify-center items-center text-gray-400  hover:text-amber-500 duration-300 cursor-pointer bg-zinc-800 rounded-full w-24 md:w-28 "
          onClick={handleLogout}
        >
          Logout
          <LogOut size={16} />
        </button>
      </div>
    </div>
  );
}
