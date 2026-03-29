import samsung from '../images/samsung.png'
function Gallery() {
  return (
    <div>
        <h2>Gallery</h2>
    <Profile />
    <hr/>
    <Profile2 />
    </div>
  )
}
export const Profile=()=>{
    return (
        <>
        <img src='images/book1.png' />
        </>
    );
}

export const Profile2=()=>{
    return (
        <>
        <img src='images/book3.png'/>
        <img src={samsung} width={200} height={250}/>
        </>
    );
}

export default Gallery;