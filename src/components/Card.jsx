import Button from "./Button.jsx";

function Card({title = "Default Title", buttonText = "Defult Button", description = "default Desc", imageUrl}){
    return(
        <div className="align-middle max-w-sm bg-white border border-amber-200 rounded-2xl mt-8 shadow overflow-hidden transition-shadow">
          <img
            className="w-full h-48 object-cover"
            src={imageUrl} alt="Sample Image" />
          <div className="p-4">
            <h2 className="text-lg font-semibold">{title}</h2>
            <p className="mt-2 text-gray-600">{description}</p>
            <Button text={buttonText}/>
          </div>
        </div>
    )
}

export default Card;