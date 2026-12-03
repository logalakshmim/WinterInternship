import { useEffect}from "react";

function Effect(){
    useEffect(()=>{
        console.log("Hi useEffect is called");
        const timer=setInterval(()=>{
            console.log("HELLO Students")
        },1000)
        //cleanuph
        return()=>{
            clearInterval(timer);
            console.log("Component stopped")
        }
    },[])
    return (

        <h1>Timer Console</h1>
    )
}
export default Effect