'use client';

import { useState } from "react";
import Chat from "../components/Chat";

export default function ChatPage() {
    const [name, setName] = useState("");
    const [ready, setReady] = useState(false);

    if (!ready) {
        return (
            <div className="p-4">
                <input
                    className="flex-1 p-2 border rounded-lg bg-white dark:bg-zinc-800 text-black dark:text-zinc-50 mr-2"
                    placeholder="Enter your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                                        onKeyDown={(e) => {
                        if (e.key === "Enter") setReady(true);
                    }}  
                />
                <button
                    className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
                    onClick={() => setReady(true)}
                >
                    Join Chat
                </button>
            </div>
        );
    }

    return <Chat username={name} />;
}