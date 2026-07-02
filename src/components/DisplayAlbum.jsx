import { useParams } from "react-router-dom";
import Navbar from "./Navbar";
import { albumsData } from "../assets/assets";

export default function DisplayAlbum() {
const {id} = useParams();
const albumData = albumsData[id];
 

  return (
    <>
    <Navbar/>
    <div className="mt-10 flex gap-8 flex-col md:flex-row md:items-end">
        <img src={albumData.image} alt=""/>
    </div>
    </>
  )
}