import { songsData } from "../assets/assets"

export const Player = () => {
  return (
    <div className="h-[10%] bg-black flex justify-between items-center text-white px-4">
        <div className="hidden lg:flex items-center gap-4">
            <img  className="w-12" src={songsData[0].image} alt=""/>
            <div>
                <p>{}</p>
            </div>
        </div>

    </div>
  )
}