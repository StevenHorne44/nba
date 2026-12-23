import nbaLogo from './images/nba.png'

export default function Title() {


    return (                
        <header className="relative flex h-20 shrink-0 items-center justify-center bg-black px-4 text-white">
            <img src={nbaLogo} alt="NBA" className="absolute left-4 h-14 w-[10%] object-contain" />
            <h1 className="m-0 text-center text-2xl font-bold md:text-3xl">NBA TEAM PICKER</h1>
        </header>
    ) 
    
}