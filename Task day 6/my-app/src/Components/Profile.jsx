import  {useContext} from "react";
import UserContext from "./UserContext";
function Profile(){

    const  user = useContext(UserContext)
    return(
        <>
        <h2>Name: {user.name}</h2>
        <h2>Age:{user.age}</h2>
        </>

    );
}
export default Profile;

