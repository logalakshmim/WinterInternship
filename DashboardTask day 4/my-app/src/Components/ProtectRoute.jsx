import { Navigate } from "react-router-dom";
function ProtectRoute(){
    const isAuthenticated=false;
    if(!isAuthenticated){
        return<Navigate to="/login" replace/>
    }
    return Children;
}
export default ProtectRoute;