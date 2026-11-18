import Image from "next/image";
import Link from "next/link";
import ExternalLink from "./components/ExternalLink";

export default function Home() {
  return (
    <div className="flex flex-col flex-1  justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-16 px-16 bg-white dark:bg-black sm:items-start">
        <div>
          <Link href="/">zac moore</Link>
          <br></br>
          <p>
            b.s. computer science, ai concentration @ university of rochester
          </p>
        </div>
        <div>
          <h6>web</h6>
        </div>
        <div>
          <span className="">zacarymoorenyc@gmail.com</span>
          <div className="flex gap-2">
            <Link className="underline" href="resume">
              resume
            </Link>
            <ExternalLink
              className="underline"
              href="https://www.linkedin.com/in/zac-moore-8368ba22a/"
            >
              linkedin
            </ExternalLink>
            <ExternalLink
              className="underline"
              href="https://github.com/zacm00re"
            >
              github
            </ExternalLink>
          </div>
        </div>
      </main>
    </div>
  );
}
