function Button({text}){
    return(
        <>
            <button className="mt-4 px-4 bg-amber-950 rounded-2xl text-white py-2 hover:bg-blue-700">
                {text}
            </button>
        </>
    )
}

export default Button;