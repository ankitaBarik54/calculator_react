import { useState } from "react"

const Calculator = () => {

    const [input, setinput] =useState('');
    const [result, setresult ] =useState(0);

    const handleinput =(value) =>{
        setinput((previnput) =>  previnput + value );
    }


    const removelastchar = () => {
        setinput((previnput)   => previnput.slice(0, -1))
        setresult(0)
    }
    const clearinput =() => {
        setinput('');
        setresult(0);
    }

    const calculateresult =() => {
        try{
            setresult(eval(input));
        }catch (ERROR){
        setresult("ERROR");
        }
    }
    return (
        <>
<div className="calculator-box">
    <div className="display">
        <input type="text" value={input}  readonly />
        <div className="results">{result}</div>
    </div>
    <div className="btn-container">
        <button onClick={()  =>   handleinput('7')}>7</button>
        <button onClick={()  =>   handleinput('8')}>8</button>
        <button onClick={()  =>   handleinput('9')}>9</button>
        <button onClick={removelastchar}className="del">DEL</button>

        <button onClick={()  =>   handleinput('4')}>4</button>
        <button onClick={()  =>   handleinput('5')}>5</button>
        <button onClick={()  =>   handleinput('6')}>6</button>
        <button onClick={()  =>   handleinput('+')}>+</button>

        <button onClick={()  =>   handleinput('1')}>1</button>
        <button onClick={()  =>   handleinput('2')}>2</button>
        <button onClick={()  =>   handleinput('3')}>3</button>
        <button onClick={()  =>   handleinput('-')}>-</button>

        <button onClick={()  =>   handleinput('.')}>.</button>
        <button onClick={()  =>   handleinput('0')}>0</button>
        <button onClick={()  =>   handleinput('/')}>/</button>
        <button onClick={()  =>   handleinput('*')}>*</button>

        <button onClick={clearinput} className="reset">RESET</button>
        <button onClick={calculateresult} className="equals">=</button>

    </div>
</div>
       </>
       
    )
}
export default Calculator
