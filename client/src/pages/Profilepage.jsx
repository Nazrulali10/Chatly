import { Camera } from "lucide-react";
import BASE_URL from "../config";

export default function Profilepage({ authUser, setauthUser }) {
  const profileFields = [{label:"Name",value:authUser.fullname} ,{label:"Email",value: authUser.email} ]
  const handleImageUpload = (e) => {
    try {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = async () => {
        const image = reader.result;
        const response = await fetch(`${BASE_URL}/user/updateprofile`, {
          method: "POST",
          headers: { "Content-type": "application/json" },
          credentials: "include",
          body: JSON.stringify({ profilepic: image }),
        });
        const result = await response.json();
        setauthUser(result);
      };
    } catch (error) {
      console.log("error in profilepage");
    }
  };
  return (
    <div className=" h-[calc(100vh-5rem)] flex w-full bg-zinc-900 justify-center px-10 md:p-0">
      <div className="flex md:flex-row flex-col bg-neutral-800 p-6 mt-15 h-120 md:h-80 rounded-2xl">
        <div className="flex flex-col md:p-6 p-4 items-center gap-4 md:gap-4">
          <h1 className="text-2xl md:text-3xl text-white ">Profile</h1>
          <div className="relative h-32 w-32 md:h-40 md:w-40">
            <img
              className="border-2 border-white rounded-full h-32 w-32 md:h-40 md:w-40 object-cover"
              src={authUser.profilepic || "/profile.png"}
              alt="profile"
            />
            <label
              className="absolute bottom-2 right-2 bg-amber-500 p-2 rounded-full shadow-md cursor-pointer hover:bg-amber-800 transition"
              htmlFor="inputload"
            >
              <Camera className="w-5 h-5 text-black" />
            </label>
            <input
              type="file"
              onChange={handleImageUpload}
              id="inputload"
              className="hidden"
              accept="image/*"
            />
          </div>
        </div>
        <div className="flex flex-col p-6">
          <span className="text-green-400 mb-3 text-sm ">Active</span>
          <div className="flex flex-col gap-6">
          {
            profileFields.map((item,i)=>(
              <div className="flex  justify-center items-center md:flex-row gap-2" key={i}>
              <p className="text-gray-300">{item.label} </p>
                <input  type="text"
              className=" border  px-4 py-3 text-gray-200 rounded-2xl  border-amber-500  text-xs"
              value={item.value}
              readOnly />
             
              </div>
            ))
          }
          </div>
         
        </div>
      </div>
    </div>
  );
}
