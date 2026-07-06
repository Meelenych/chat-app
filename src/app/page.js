import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex justify-between gap-6 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
         <div>
          <Image
          className="h-auto dark:invert"
          src="/next.svg"
          alt="Next.js logo"
          width={100}
          height={20}
        />
        </div>
        <div>
          <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
            CHAT APP
          </h1>
  
        </div>
        <div className="font-medium">
          <a
            className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[158px]"
            href="/chat"
            rel="noopener noreferrer"
          >
            <Image
              className="h-auto dark:invert"
              src="/vercel.svg"
              alt="Vercel logomark"
              width={16}
              height={16}
            />
            Go to Chat
          </a>
        </div>
      </main>
    </div>
  );
}
