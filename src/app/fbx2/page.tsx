"use client";

import CharacterV2 from "~/components/CharacterV2";
import { Chat } from "~/components/chat/chat";

export default function FbxPage() {
  return (
    <div className="w-[100vw] h-[100vh]">
      <div className="w-[450px] h-[600px] bg-gradient-to-b from-[#2e026d] to-[#15162c] absolute top-24 right-14 z-10 rounded-lg shadow-lg p-4 overflow-scroll">
        <Chat />
      </div>
      <CharacterV2 modelPath="/animations/dancing.fbx" />
    </div>
  );
}
