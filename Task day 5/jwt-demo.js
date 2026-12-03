import jwt from "jsonwebtoken";
import { configDotenv } from "dotenv";

configDotenv();
const user={
    id:1,
    username:"Loga",
    email:"loga@gmail.com"
}
async function jwtDemo(){
    const token=jwt.sign(
        {
            id:user.id,
            email:user.email
        },
        process.env.JWT_SECRET,
        {
            expiresIn:"1h"
        }
    )
    console.log("generated token:",token);
    console.log(token);
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log("verified token data:");
    console.log(decoded);
    console.log("User id:",decoded.id);
    console.log("user email:",decoded.email);
    try {
    const invalidtoken = token + "123";

    jwt.verify(
        invalidtoken,
        process.env.JWT_SECRET
    );

}
catch(error) {
    console.log("Invalid token!");
    console.log("Error:", error.message);
}
}
jwtDemo();
