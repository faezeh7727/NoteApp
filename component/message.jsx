export default Message

function Message({text,icon,children}) {
    
    return(
        <div className=" flex flex-col items-center font-semibold text-gray-500">{text}{icon}{children}</div>
        
    )
}