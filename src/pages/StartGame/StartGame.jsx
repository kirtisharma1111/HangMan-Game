import { useNavigate } from "react-router-dom";
import TextInputFormContainer from "../../Components/TextInputForm/TextInputFormContainer"

function StartGame(){
    const navigate = useNavigate();
    function handleSubmit(value){
        // if (!value) return;
        navigate('/play',{state: {wordSelected: value}});
    }
    return(
        <div>
            <h1>Start Game</h1>
            <TextInputFormContainer onSubmit={handleSubmit}/>
        </div>
    );
}
export default StartGame;