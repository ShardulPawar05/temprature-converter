import { useState } from 'react';
import './Dashboard.css';
export default function Dashbpoard() {
    const [degree, setdegree] = useState(0);
    const [unit, setunit] = useState("c");
    const [convertToUnit, setConvertTounit] = useState("Fahrenheit");
    const [output, setoutput] = useState(32);
    const [outputunit, setoutputUnit] = useState("F");

    function handleDegreechange(event){
        console.log('event: ', event);
        setdegree(event.target.value);
    }
    function handleunitchange(event){
        setunit(event.target.value)

    }
    function handleConvertToUnit(event){
        setConvertTounit(event.target.value);

    }
    function handleConvertButton(){
        console.log(degree, unit, convertToUnit);
        if (convertToUnit==="Fahrenheit"){
            setoutput(degree*9/5+32)
             ;

            setoutputUnit( "F")
        }
        else if(convertToUnit==="Celsius"){
            setoutput(degree*5/9+32);
            setoutputUnit("C")
        }
        
        
        
    }
    return (
        <div className='outerdiv'>
            {/* inner div for a dispaly box */}
            <div className='mainbox'>
                <div className="innerbox">
                    {/* left side of the display box */}
                    <div className='rightSection'>
                        <div className='rightSectionHeading'>Enter the temprature</div>
                        <div>Degree</div>
                        <div><input type="number"  value={degree} onChange={handleDegreechange}/>
                            <select className='inputList' value={unit} onChange={handleunitchange}>
                                <option>°C</option>
                                <option>°F</option>
                            </select>
                        </div>
                        <div>convert in </div>
                        <select className='selctlist' value={convertToUnit} onChange={handleConvertToUnit}>
                            <option>Fahrenheit</option>
                            <option>Celsius</option>
                        </select>
                        <button onClick={handleConvertButton}>Convert</button>

                    </div>
                    {/* right side of the display box */}
                    <div className='leftSection'>
                        <div>{output}<sup>o{outputunit}</sup> </div>
                    </div>
                </div>


            </div>
        </div>
    )
}