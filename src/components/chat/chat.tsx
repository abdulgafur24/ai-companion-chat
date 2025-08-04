import { useState } from "react";

import { api } from "~/trpc/react";
import TargetCursor from "../target-cursor/target-cursor";

export const Chat = () => {
  const [message, setMessage] = useState("");
  const chatMutation = api.chat.chat.useMutation({
    onSuccess: (data) => {
      console.log(data);
    },
  });

  return (
    <div className="w-full max-w-xs">
      <TargetCursor />
      {chatMutation.data && <p className="text-white">{chatMutation.data}</p>}

      <form
        onSubmit={(e) => {
          e.preventDefault();
          chatMutation.mutate({ message });
        }}
        className="flex gap-2"
      >
        <input
          type="text"
          placeholder="Message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full rounded-lg bg-white/10 px-4 py-2 text-white"
        />
        <button
          type="submit"
          className="rounded-lg bg-white/10 font-semibold transition hover:bg-white/20 w-6"
          disabled={chatMutation.isPending}
        >
          {chatMutation.isPending ? "L" : "S"}
        </button>
      </form>

      <div className="flex flex-col gap-4 mt-4">
        <div className="text-white w-full h-10 border border-dashed border-white cursor-target">
          Hello
        </div>
        <div className="text-white w-full h-10 border border-dashed border-white cursor-target">
          Hello
        </div>
      </div>
    </div>
  );
};
