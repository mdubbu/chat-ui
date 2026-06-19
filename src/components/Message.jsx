function Message({text, sender}) {

    return (
        <div className={'message${text'}>
            {text}
        </div>
    );
}

export default Message;