import { useState } from 'react'
import { Chatbot } from 'supersimpledev';
import './ChatInput.css'



export function ChatInput({ chatMessages , setChatMessages}){

    const [inputText, setInputText] = useState(' ');
    function saveInputText(event){
        

        setInputText(event.target.value);
        
    }

    function sendMessage(){
        console.log(inputText);

        const newChatMessages = [
            ...chatMessages,
            {
                message: inputText,
                sender: 'user',
                id: crypto.randomUUID
            }
        ]

        setChatMessages(newChatMessages);

        const response = Chatbot.getResponse(inputText);
        setChatMessages([
            ...newChatMessages,
            {
                message: response,
                sender: 'robot',
                id: crypto.randomUUID
            }
        ]);
        

        setInputText('')
    }

    return(
        <div className="chat-input-container">
            <input 
                type="text" 
                placeholder="Send a message to chtabot"
                // required= 'true'
                size="30"
                onChange={saveInputText}
                value={inputText}
                className = 'chat-input'
            />
            <button 
                onClick={sendMessage} 
                //class="text-2xl font-bold " 
                className = 'send-button'
            > Send 
            </button>
        </div>
    );
}