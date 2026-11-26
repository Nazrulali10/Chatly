

import Chatanimation from "./Chatanimation";

export default function Nochatselected() {
    return (
        <div className="flex flex-col items-center justify-center h-full ">
            <div className="h-25 w-25">
                <Chatanimation />
            </div>
            <p className="text-gray-400 text-xs md:text-sm mt-2">
                 start a conversation
            </p>
        </div>
    );
}
