import { useState } from "react";
import TextInputForm from "./TextInputForm";

//container component
function TextInputFormContainer({onSubmit}){
     const[value,setValue]=useState('');
    const[inputType,setInputType] = useState('password');

    function handleFormSubmit(event){
        event.preventDefault();
        console.log('Form Submitted',value);
        onSubmit?.(value); 
    }
    function handleTextInputChange(event){
        console.log('Text Input Changed');
        console.log(event.target.value);
        setValue(event.target.value);
    }
    return(
        // calling the presentation layer component
        <TextInputForm
        handleFormSubmit={handleFormSubmit}
        handleTextInputChange={handleTextInputChange}
        value={value}
        inputType={inputType}
        setInputType={setInputType}
        />
    )
}
export default TextInputFormContainer;