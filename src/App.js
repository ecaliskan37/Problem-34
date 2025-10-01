import Image from 'next/image'
import { createContext, useContext, useState, useRef, useEffect } from 'react'

const SessionContext = createContext(null)
const ToogleContext = createContext(false)

export default function App() {
  const [session, setSession] = useState(null);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    // Sayfa yüklendiğinde localStorage'dan tema uygula
    if (localStorage.getItem("theme") === "dark") {
      document.documentElement.classList.add("dark");
      setIsDark(true);
    }
  }, []);

  const toggleDarkMode = () => {
    console.log("dödd")
    document.documentElement.classList.toggle("dark");
    const newTheme = !isDark ? "dark" : "light";
    localStorage.setItem("theme", newTheme);
    setIsDark(p => !p);
  };


  return (
    <SessionContext.Provider value={session} >
      <div className='bg-white dark:bg-gray-900 text-black dark:text-white transition-colors duration-500'>
        <Header set={setSession} />
        <Hero />
        <button className="transition-colors duration-300 px-4 py-2 rounded text-white bg-blue-700 dark:bg-gray-700"
          onClick={toggleDarkMode}>
          TOGGLE
        </button>
      </div>
    </ SessionContext.Provider >
  )
}

function Header({ set }) {
  const session = useContext(SessionContext);
  return (
    <header className='fixed top-0 w-full inset-x-0 top-0 z-50'>
      <nav
        className='flex items-center justify-between p-6 lg:px-8'
        aria-label='Global'
      >
        <Logo />
        {session != null ?
          (<>
            <label className='items-center animate-slide-down'>Hoş geldiniz,{session.name}</label>
          </>) : (
            <>
              <div className='justify-evenly border border-gray-400 text-gray-60 inline-flex'>
                <span>GS</span>
                <span className='h-10 w-10 items-center justify-center rounded-full bg-yellow-500'></span>
                <span className='h-10 w-10 items-center justify-center rounded-full bg-red-500'></span>
                <button>
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="m21 7.5-2.25-1.313M21 7.5v2.25m0-2.25-2.25 1.313M3 7.5l2.25-1.313M3 7.5l2.25 1.313M3 7.5v2.25m9 3 2.25-1.313M12 12.75l-2.25-1.313M12 12.75V15m0 6.75 2.25-1.313M12 21.75V19.5m0 2.25-2.25-1.313m0-16.875L12 2.25l2.25 1.313M21 14.25v2.25l-2.25 1.313m-13.5 0L3 16.5v-2.25" />
                  </svg>
                </button>
                <span>ALIR</span>
              </div>
            </>
          )}
        < Avatar set={set} />
      </nav>
    </header>
  )
}

function Avatar({ set }) {
  const session = useContext(SessionContext)
  const log = useRef(0)

  return (
    <div className='items-center space-x-2 flex lg:flex-1 lg:justify-end hover:scale-110 transition-transform'>
      {session != null ?
        (
          <>
            <span className='inline-flex h-10 w-10 items-center justify-center rounded-full bg-gray-500'>
              <span className='text-lg font-medium leading-none text-white'>
                {session.initials}
              </span>
            </span>
            <span>{session.name}</span>
            <button className="active:animate-spin duration-[150ms]"
              onClick={() => {
                set(null)
              }}>Log Out</button>
          </>
        )
        :
        <div className='justify-evenly'>
          <button onClick={() => set({ name: "Namık Korona", initials: "NK" })}>Sign In</button>
        </div>
      }
    </div >
  )
}

function Logo() {
  return (
    <div className='flex lg:flex-1'>
      <a href='#' className='-m-1.5 p-1.5'>
        <span className='sr-only'>Şirketiniz</span>
        <Image
          className='h-8 w-auto'
          src='/mark.svg'
          alt='Tailwind Logo'
          width={500}
          height={500}
        />
      </a>
    </div>
  )
}



function Hero() {

  return (
    <div className="transition-colors duration-500 relative isolate px-6 pt-14 lg:px-8">
      <div
        className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80
        dark:bg-gray-700 bg-white text-black"
        aria-hidden="true"
      >
        <div
          className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2
          rotate-[30deg] bg-gradient-to-tr from-[#ff80b5] to-[#9089fc] opacity-30 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"
          style={{
            clipPath:
              "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
          }}
        />
      </div>
      <div className="dark:bg-gray-700 bg-white text-black mx-auto max-w-2xl py-32 sm:py-48 lg:py-56 transition-colors duration-500">
        <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-6xl text-center">
          Online işinizi zenginleştirecek veriler
        </h1>
        <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-300 text-center">
          Anim aute id magna aliqua ad ad non deserunt sunt. Qui irure qui lorem cupidatat commodo. Elit
          sunt amet fugiat veniam occaecat fugiat aliqua.
        </p>
      </div>
    </div>
  );
}
