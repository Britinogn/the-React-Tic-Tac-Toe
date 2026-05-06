import UserImages from '../assets/img/image.png'
import AiImages from '../assets/img/aichat.jpg'
import './ChatMessage.css'

export function ChatMessage({message , sender}){
    //console.log(props);
    // const message = props.message
    // const sender = props.sender
    // const  {message , sender} = props

    /*if (sender === 'robot') {
        return(
            <>
                <img src="/img/aichat.jpg" alt="RobotIcon" width="50" />
                {message}
            </>
        )
    }*/


    return(
        <div className={sender === 'user' 
            ?'chat-message-user'
            :'chat-message-robot'
        }>
            {sender === 'robot' &&  (
                <img src={AiImages} alt="RobotIcon" className="chat-image" />
            )}

            <div className="chat-message-text">
                {message}
            </div>
            

            {sender === 'user' && (
                <img src={UserImages} alt="UserIcon" className="chat-image"  />
            )}
        </div>
    );
}