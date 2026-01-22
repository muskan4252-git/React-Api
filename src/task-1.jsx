import { useState } from "react"

export default function IncreasesDecrease () {

    const [digit, setDigit] = useState(0)

    const IncreaseHandler = () => {
        const newDigit = digit + 1;
        setDigit(newDigit)
    }
    const DecreaseHandler = () => {
        const newDigit = digit - 1;
        setDigit(newDigit)
    }
    const ResetHandler = () => {
        setDigit(0)
    }

    return(
        <div>
            <h2 style={{color:'darkblue'}}>Task-1</h2>
            <h3>Digit: {digit}</h3>
            <button onClick={IncreaseHandler}>Increase</button>
            <button onClick={DecreaseHandler}>Decrease</button>
            <button onClick={ResetHandler}>Reset</button>
        </div>
    )
}