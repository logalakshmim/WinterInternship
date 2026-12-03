const checkRole = (req, res, next) => {
    console.log("Role checking middleware executed");
    console.log("User Role:", req.body.role);
    if (req.body.role === "admin") {
        console.log("Admin access granted");
        next();
    }
    else {
        console.log("Access Denied - Admin only");

        res.status(403).json({
            message: "Access Denied. Only Admin can access this resource."
        });
    }
};
console.log("CheckRole middleware loaded");
export default checkRole;