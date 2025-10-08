interface props{
    message: string;
}

function Notification({message}: props){
    if (!message) return null;
    return (
    <div className="notification">
      {message}
    </div>
  );
}

export default Notification;


