// text -> the text to be guessed

import { getAllCharacters } from "./MaskedTextUtility";

// usedletter -> the array of letters that have been guessed so far
function MaskedText({text, usedLetters}){
    const letters = getAllCharacters(text,usedLetters).split('');
    return(
        <>
        {letters.map((letters,index)=>{
            return(
                <span key={`letter-${index}`} className="inline-block mx-1 ">{letters}</span>
            )
        })}
        </>
    );
}

export default MaskedText;