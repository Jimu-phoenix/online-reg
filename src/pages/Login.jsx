import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"

export default function Login(){

    const [repReg, setRepReg] = useState("")
    const [repPassword, setRepPassword] = useState("")
    const [repData, setRepData] = useState([])
    const navigate = useNavigate();

    

   useEffect(() => {
    fetchRepData();
   }, [])

   const fetchRepData = async () => {
        try {
            const res = await fetch('http://localhost:3000/rep');
            const data = await res.json();
            console.log(data);
            setRepData(data)
            
        } catch (error) {
            throw new Error("Error getting data:", error);            
        }
   }

   function cleanReg(word){
    let newWord = ""
    for(let i = 0;i < word.length;i++){
        newWord += word.charAt(i) === '/' ? '-' :  word.charAt(i);
    }
    console.log(newWord)
    return newWord
   }

    const handleLogin = async (e) => {
    e.preventDefault();
    // Access the value property of the input elements
    const regNumber = cleanReg(e.target.reg.value);
    const password = e.target.password.value;
    setRepReg("")
    setRepPassword("")

    

    let loggedRep = null; 

    repData.forEach((rep) => { // Use forEach for iterating without creating a new array
        if((rep.student && rep.student.toUpperCase() === regNumber.toUpperCase()) && rep.password === password){
            loggedRep = {
                reg: regNumber,
                pword: password
            };
            navigate('/rep')
        }
    })

    if(!loggedRep){
        console.log("Wrong Credentials")
    }

}


    return(
        <article>

            {/* <h1>{"House"}</h1> */}
        <form onSubmit={handleLogin}>
            <input type="text"
                name="reg"
                placeholder="Reg Number"
                value={repReg}
                onChange={(e) => {setRepReg(e.target.value)}}
                required
             />

             <input type="password"
                name="password"
                placeholder="Password"
                value={repPassword}
                onChange={(e) => {setRepPassword(e.target.value)}}
                required
             />
             
             <button type="submit">Login</button>
        </form>
    </article>
    )
}