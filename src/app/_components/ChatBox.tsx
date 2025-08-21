import axios from "axios";
import { Loader, Loader2, Send } from "lucide-react";
import React, { useState } from "react";
import { Button } from "~/components/ui/button";
import { Textarea } from "~/components/ui/textarea";
import EmptyBoxState from "./EmptyBoxState";
import GroupSizeUi from "./GroupSizeUi";
import BudgetUi from "./BudgetUi";
import SelectDayUi from "./SelectDayUi";
import FinalUi from "./FinalUi";

type Message = {
  role: string;
  content: string;
  ui?: string; // Optional field for generative UI
};

const ChatBox = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [userInput, setUserInput] = useState<string>();
  const [loading, setLoading] = useState<boolean>(false);
  const [failed, setFailed] = useState<boolean>(false);
  const onSend = async () => {
    try {
      if (!userInput?.trim()) return;
      setLoading(true);
      setUserInput("");
      const newMessage: Message = {
        role: "user",
        content: userInput,
      };

      setMessages((prev: Message[]) => [...prev, newMessage]);
      const result = await axios.post("/api/aimodel", {
        messages: [...messages, newMessage],
      });

      setMessages((prev: Message[]) => [
        ...prev,
        { role: "assistant", content: result?.data?.resp, ui: result?.data?.ui },
      ]);
      console.log("response:", result);
      result.data.error ? setFailed(true) : null;
    } catch (error) {
      console.log("Error:", error);
      setFailed(true);
    } finally {
      setLoading(false);
    }
  };

  const RenderGenerativeUi = (ui: string | undefined) => {
    if (ui === "budget") {
      return (
        <BudgetUi
          onSelectedOption={(v: string) => {
            setUserInput(v);
            onSend();
          }}
        />
      );
    } else if (ui === "groupSize") {
      return (
        <GroupSizeUi
          onSelectedOption={(v: string) => {
            setUserInput(v);
            onSend();
          }}
        />
      );
    } else if (ui === "tripDuration") {
      return (
        <SelectDayUi
          onSelectedOption={(v: string) => {
            setUserInput(v.toString());
            onSend();
          }}
        />
      );
    } else if(ui === "final"){
      return <FinalUi onSelectedOption={(v: string) => {
          setUserInput(v);
          onSend();
        }} />;
    }
  };

  const handleInput = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      onSend();
    }
  };

  return (
    <div className="h-[88vh] flex flex-col p-4 justify-between">
      {/* Display chat messages here */}
      {messages?.length === 0 ? (
        <EmptyBoxState
          onSelectSuggestion={(title: string) => {
            setUserInput(title);
            onSend();
          }}
        />
      ) : (
        <section className="flex-1 overflow-y-auto p-4 j">
          {messages.map((message: Message, index) => {
            return message.role === "user" ? (
              <div className="flex justify-end mt-2" key={index}>
                <div className="max-w-lg bg-primary text-white px-4 py-2 rounded-lg">{message.content}</div>
              </div>
            ) : !failed ? (
              <div className="flex justify-start mt-2" key={index}>
                <p className="max-w-lg bg-gray-100 text-gray-800 px-4 py-2 rounded-lg">
                  {message.content} {RenderGenerativeUi(message.ui ?? "")}
                </p>
              </div>
            ) : (
              <div className="flex justify-start mt-2" key={index}>
                <p className="max-w-lg bg-red-100 text-red-800 px-4 py-2 rounded-lg">
                  Failed to generate response. Please try again.
                </p>
              </div>
            );
          })}

          {loading && (
            <div className="flex justify-start mt-2">
              <p className="max-w-lg bg-gray-100 text-gray-800 px-4 py-2 rounded-lg">
                <Loader2 className="animate-spin" />
              </p>
            </div>
          )}
        </section>
      )}

      {/* chat box input */}
      <section className="">
        <div className="relative mt-10 w-full max-w-4xl h-28">
          <div className="h-full w-full border shadow rounded-2xl flex items-center justify-between">
            <Textarea
              className="h-full  resize-none bg-transparent border-none focus-visible:ring-0 shadow-none p-4"
              placeholder="Type your travel plans here..."
              onChange={(e) => setUserInput(e.target.value ?? "")}
              value={userInput}
              onKeyDown={handleInput}
            />
            <Button
              size={"icon"}
              className="absolute bottom-3 right-3 w-[30px] h-[30px] cursor-pointer hover:scale-105 transition-all duration-300"
              onClick={onSend}
            >
              <Send className="size-3" />
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ChatBox;
