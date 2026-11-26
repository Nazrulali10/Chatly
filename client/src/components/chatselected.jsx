import { useEffect, useState } from "react";
import Chatheader from "./Chatheader";
import Chatinput from "./Chatinput";
import ScrollToBottom from "react-scroll-to-bottom";
import BASE_URL from "../config";
import Chatanimation from "./Chatanimation";
import Nochatselected from "./Nochatselected";

export default function Chatselected({
  selectedUser,
  setselectedUser,
  authUser,
  onlineUsers,
  socket,
}) {
  const [messages, setmessages] = useState([]);

  useEffect(() => {
    const getmessages = async () => {
      const response = await fetch(`${BASE_URL}/message/${selectedUser._id}`, {
        method: "GET",
        headers: { "Content-type": "application/json" },
        credentials: "include",
      });
      const result = await response.json();
      setmessages(result);
    };
    const subscribeToMessages = () => {
      socket.on("newMessages", (newMessages) => {
        setmessages((prevMessages) => [...prevMessages, newMessages]);
      });
    };
    getmessages();
    subscribeToMessages();
    return () => {
      socket.off("newMessages");
    };
  }, [selectedUser._id, messages, socket]);

  return (
    <div className="flex flex-col h-full w-full overflow-hidden">
      <Chatheader
        onlineUsers={onlineUsers}
        selectedUser={selectedUser}
        setselectedUser={setselectedUser}
      />

      <ScrollToBottom className="flex-1 overflow-y-auto  px-4 md:px-12 md:py-3">
        {messages.length > 0 ? (
          <div className="h-full ">
            {messages.map((message) => (
              <div
                className={
                  message.senderid === authUser._id
                    ? "flex justify-end gap-2"
                    : "flex justify-start gap-2"
                }
                key={message._id}
              >
                 <div className="text-white font-semibold text-xs md:text-xs mb-1">
                    <p>
                      {message.senderid === authUser._id
                        ? authUser.fullname
                        : selectedUser.fullname}
                    </p>
                  </div>
                <img
                  className="w-9 md:w-12 h-9 md:h-12 border rounded-full object-cover "
                  src={
                    message.senderid === authUser._id
                      ? authUser.profilepic || "/profile.png"
                      : selectedUser.profilepic || "/profile.png"
                  }
                  alt="profile"
                />

                <div className={`relative flex flex-col   text-center min-w-20 max-w-100 px-3 py-2   rounded-3xl mb-4 ${message.senderid === authUser._id
                    ? "bg-zinc-800 text-gray-300"
                    : "bg-amber-600 text-black"
                }`}>
                 

                  {message.image && (
                    <img
                      className="max-h-45 max-w-35 border border-gray-400 rounded-lg mb-2 object-cover"
                      src={message.image}
                      alt="message"
                    />
                  )}

                  {message.text && (
                    <p className="text-base break-words ">{message.text}</p>
                  )}

                  {/* <div className="text-xs self-end  text-gray-300">
                    <p>
                      {new Date(message.timestamp).getHours()}:
                      {new Date(message.timestamp)
                        .getMinutes()
                        .toString()
                        .padStart(2, "0")}
                    </p>
                  </div> */}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <Nochatselected/>
        )}
      </ScrollToBottom>

      <div className="border-t sticky bottom-0  bg-white">
        <Chatinput selectedUser={selectedUser} />
      </div>
    </div>
  );
}
