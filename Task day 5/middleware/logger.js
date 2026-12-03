const logger=(req,res,next)=>{
    console.log("Logger middleware executed");
    console.log("Request Method:", req.method);
    console.log("Request URL:",req.originnalUrl);
    next();
};
console.log("Logger middleware loaded");
export default logger;