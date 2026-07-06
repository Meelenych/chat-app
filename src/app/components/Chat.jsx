'use client';

import { useEffect, useState, useRef } from "react";
import { socket } from "../lib/socket";
import { getUserNameColor } from "../lib/getUserNameColor";

export default function Chat({ username }) {
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState("");

    useEffect(() => {
        socket.auth = { username };
        socket.connect();

        function handleMessage(msg) {
            setMessages((prev) => [...prev, msg]);
        }

        function handleSystem(msg) {
            setMessages(prev => [
                ...prev,
                {
                    system: true,
                    ...msg,
                },
            ]);
        }

        // Listen for incoming messages from the server
        socket.on("message", handleMessage);
        socket.on("system", handleSystem);

        // Clean up the event listener when the component unmounts
        return () => {
            socket.off("message", handleMessage);
            socket.off("system", handleSystem);
            socket.disconnect();
        };
    }, [username]);


    const bottomRef = useRef(null);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    const sendMessage = () => {
        if (!input.trim()) return; // Prevent sending empty messages
        socket.emit("message", input);
        setInput(""); // Clear the input field after sending
    }

    return (
        <div className="flex flex-col h-screen bg-zinc-50 dark:bg-black font-sans">

            {/* Header */}
            <h1 className="p-4 text-3xl font-semibold text-black dark:text-zinc-50">
                CHAT APP
            </h1>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4">
                <div className="flex flex-col gap-2 p-4 border rounded-lg bg-white dark:bg-zinc-800">
                    {messages.map((msg, index) => (
                        <div key={index} className="text-black dark:text-zinc-50">
                            {msg.system ? (
                                <div className="text-center text-sm italic text-zinc-500">
                                    {msg.text}
                                </div>
                            ) : (
                                <div>
                                    <span className="text-xs text-zinc-500 ml-2">
                                        {msg.timestamp}{' '}
                                    </span>
                                    <strong style={{ color: getUserNameColor(msg.user) }}>
                                        {msg.user}:{' '}
                                    </strong>
                                    {msg.text}

                                </div>
                            )}
                            <div ref={bottomRef} />
                        </div>
                    ))}
                </div>
            </div>

            {/* Input */}
            <div className="p-4 border-t flex gap-2 bg-white dark:bg-zinc-900">
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                    className="flex-1 p-2 border rounded-lg bg-white dark:bg-zinc-800 text-black dark:text-zinc-50"
                    placeholder="Type a message..."
                />
                <button
                    onClick={sendMessage}
                    className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
                >
                    Send
                </button>
            </div>
        </div>
    );
}