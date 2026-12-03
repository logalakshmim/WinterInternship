import bcrypt from 'bcrypt';
const password = "Loga";
async function passwordDemo(){
    const hashedPassword = await bcrypt.hash(password, 10);
    console.log("Original Password:", password);
    console.log("Hashed Password:", hashedPassword);
    
    const isMatch = await bcrypt.compare(password, hashedPassword);
    console.log("Password Match:", isMatch);
    const isMatchWrong = await bcrypt.compare("WrongPassword", hashedPassword);
    console.log("Wrong Password Match:", isMatchWrong);
}
passwordDemo();
 
