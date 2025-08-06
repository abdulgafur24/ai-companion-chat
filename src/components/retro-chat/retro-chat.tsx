import { IconArrowRight, IconPlayerRecordFilled } from "@tabler/icons-react";
import Noise from "../noise/noise";
import TargetCursor from "../target-cursor/target-cursor";
import { api } from "~/trpc/react";
import { useState, useRef, useEffect } from "react";
import FuzzyText from "../fuzzy-text/fuzzy-text";
import { dispatchLightEvent, type LightAction } from "~/lib/light-events";

export const RetroChat = () => {
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  const [messages, setMessages] = useState<string[]>([]);

  const [history, setHistory] = useState<
    {
      role: "user" | "model";
      parts: { text: string }[];
    }[]
  >([]);

  const [query, setQuery] = useState<{
    message: string;
    trackId: string | null;
  }>({
    message: "",
    trackId: null,
  });

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    const scrollToBottom = () => {
      if (chatContainerRef.current) {
        chatContainerRef.current.scrollTop =
          chatContainerRef.current.scrollHeight;
      }
    };

    // Add a small delay to ensure content is rendered
    const timeoutId = setTimeout(scrollToBottom, 100);

    return () => clearTimeout(timeoutId);
  }, [history, messages]);

  api.chat.sendMessageStream.useSubscription(
    {
      message: query.message,
      trackId: query.trackId!,
      history,
    },
    {
      enabled: !!query.trackId,
      onStarted: () => {
        console.log("started");
        setIsLoading(true);
      },
      onData: (response) => {
        if (response.data.type === "function-call") {
          dispatchLightEvent({
            action: response.data.parameters?.action as LightAction,
            intensity: response.data.parameters?.intensity as
              | number
              | undefined,
          });
        }
        if (response.data.type === "text") {
          const text = response.data.text;
          setMessages((prev) => [...prev, text]);
        }
      },
      onComplete: () => {
        setHistory((prev) => {
          const newHistory = [
            ...prev,
            {
              role: "user" as const,
              parts: [{ text: query.message }],
            },
          ];

          if (messages.length > 0) {
            newHistory.push({
              role: "model" as const,
              parts: [{ text: messages.join("") }],
            });
          }

          return newHistory;
        });
        setMessages([]);
        setQuery({ message: "", trackId: null });
        setIsLoading(false);
        console.log("complete");
      },
      onError: (error) => {
        console.log(error);
      },
    }
  );

  return (
    <div className="w-full h-full border-2 border-green-700 bg-green-950/70 relative overflow-hidden">
      <TargetCursor spinDuration={7} />
      <div className="relative w-full h-[calc(100%-64px)] overflow-hidden">
        <Noise patternAlpha={25} />

        <div
          ref={chatContainerRef}
          className={
            "w-full h-full p-4 text-green-600 retro-text overflow-y-scroll scroll-smooth [&::-webkit-scrollbar]:w-2 dark:[&::-webkit-scrollbar-thumb]:bg-green-700"
          }
        >
          {history.map((message, index) => (
            <p
              key={message.parts[0]?.text ?? index}
              className="cursor-target mb-2"
            >
              <FuzzyText baseIntensity={0.008} enableHover={false}>
                {message.role}: {message.parts[0]!.text}
              </FuzzyText>
            </p>
          ))}
          <FuzzyText baseIntensity={0.008} enableHover={false}>
            {messages.length > 0 && "model: "}
            {messages}
          </FuzzyText>
        </div>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          setMessage("");
          setQuery({ message, trackId: crypto.randomUUID() });
        }}
        className="w-full h-[64px] border-t-2 border-green-700 flex gap-2"
      >
        <input
          type="text"
          disabled={isLoading}
          placeholder={isLoading ? "Please wait..." : "Message..."}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="text-2xl text-green-600 w-full h-full px-3 bg-transparent border-none outline-none border-r-2 border-green-700 relative cursor-target"
        />
        <button
          disabled={isLoading}
          className="bg-green-700 text-white px-3 py-2 w-[64px] cursor-target flex items-center justify-center"
        >
          {isLoading ? (
            <IconPlayerRecordFilled color="#006400" className="animate-pulse" />
          ) : (
            <IconArrowRight />
          )}
        </button>
      </form>
    </div>
  );
};
