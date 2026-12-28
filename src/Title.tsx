import nbaLogo from './images/nba.png'

export default function Title() {


    return (                
        <header className="relative flex h-20 shrink-0 items-center justify-center bg-black px-4 text-white">
            <img src={nbaLogo} alt="NBA" className="absolute left-0 h-20 w-[2.4%] object-contain" />
            <h1 className="m-0 text-center text-5xl font-bold md:text-5xl">NBA TEAM PICKER</h1>
            <img src={nbaLogo} alt="NBA" className="absolute right-0 h-20 w-[2.4%] object-contain" />
        </header>
    ) 
    
}