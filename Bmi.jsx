import React, { useState } from 'react';
import "./Style.css";

export const Bmi = () => {
    const [weight, setWeight] = useState('');
    const [height, setHeight] = useState('');
    const [bmiResult, setBmiResult] = useState('');
    const [msg, setMsg] = useState('');

    const handleInput = (event) => {
        const { name, value } = event.target;
        if (name === 'Weight') setWeight(value);
        if (name === 'Height') setHeight(value);
        

    };
    const calculate = () => {
        //Formula BMI=weight/m*m
        //1feet=0.3048
        let meter = height * 0.3048;
        let meterSquare = meter * meter;
        let bmi = (weight / meterSquare).toFixed(2);
        console.log(bmi)
        setBmiResult(`Your BMI is : ${bmi}`)
        if (bmi < 18) {
            setMsg("You are UnderWeight")
        }
        if (bmi >= 18 && bmi < 25) {
            setMsg("You are Normal Weight")
        }
        if (bmi >= 25 && bmi < 30) {
            setMsg("You are OverWeight")
        }
        if (bmi >= 30) {
            setMsg("You are Obesity")
        }
    }


    const reloadBtn = () => {
        window.location.reload()
    };

    return (
        <div className="container">
            <h1 className="title">BMI Calculator</h1>
            <div className="input-group">
                <label>Enter your Weight (kg)</label>
                <input
                    type="text"
                    placeholder="Enter Your Weight"
                    name="Weight"
                    // value={weight}
                    onChange={handleInput}
                />
            </div>
            <div className="input-group">
                <label>Enter your Height (feet)</label>
                <input
                    type="text"
                    placeholder="Enter Your Height"
                    name="Height"
                    // value={height}
                    onChange={handleInput}
                />
            </div>
            <div className="btns">
                <button onClick={calculate}>Calculate</button>
                <button className="reloadBtn" onClick={reloadBtn}>Reset</button>
            </div>
            <div className="result">
               <p> {bmiResult}</p>
                <p>{msg}</p>
            </div>
        </div>
    );
};

