// import express from "express";

// const router = express.Router();

// const students = [
//     { id: 1, name: "MEGNA", department: "CSE" },
//     { id: 2, name: "loga", department: "ECE" },
//     { id: 3, name: "kayal", department: "IT" }
// ];


// router.get("/", (req, res) => {
//     res.status(200).json(students);
// });


// router.get("/:id", (req, res) => {
//     const id = Number(req.params.id);

//     const student = students.find((s) => s.id === id);

//     if (!student) {
//         return res.status(404).json({
//             message: "Student not found"
//         });
//     }

//     res.status(200).json(student);
// });


// router.post("/", (req, res) => {
//     const newStudent = {
//         id: students.length + 1,
//         name: req.body.name,
//         department: req.body.department
//     };

//     students.push(newStudent);

//     res.status(201).json({
//         message: "Student added successfully",
//         student: newStudent
//     });
// });


// router.put("/:id", (req, res) => {
//     const id = Number(req.params.id);

//     const student = students.find((s) => s.id === id);

//     if (!student) {
//         return res.status(404).json({
//             message: "Student not found"
//         });
//     }

//     student.name = req.body.name;
//     student.department = req.body.department;

//     res.status(200).json({
//         message: "Student updated successfully",
//         student
//     });
// });


// router.patch("/:id", (req, res) => {
//     const id = Number(req.params.id);

//     const student = students.find((s) => s.id === id);

//     if (!student) {
//         return res.status(404).json({
//             message: "Student not found"
//         });
//     }

//     if (req.body.name !== undefined) {
//         student.name = req.body.name;
//     }

//     if (req.body.department !== undefined) {
//         student.department = req.body.department;
//     }

//     res.status(200).json({
//         message: "Student partially updated",
//         student
//     });
// });


// router.delete("/:id", (req, res) => {
//     const id = Number(req.params.id);

//     const index = students.findIndex((s) => s.id === id);

//     if (index === -1) {
//         return res.status(404).json({
//             message: "Student not found"
//         });
//     }

//     const deletedStudent = students.splice(index, 1);

//     res.status(200).json({
//         message: "Student deleted successfully",
//         student: deletedStudent[0]
//     });
// });

// export default router;
import express from "express";

const router = express.Router();

// Initial Student Data
const students = [
    { id: 1, name: "Megna", department: "CSE" },
    { id: 2, name: "Kayal", department: "ECE" },
    { id: 3, name: "Loga", department: "IT" },
    {id:  4,name:"Dhinesh",department:"CSE"}
];

// 1. POST - Add New Student
router.post("/", (req, res) => {

    const newStudent = {
        id: students.length + 1,
        name: req.body.name,
        department: req.body.department
    };

    students.push(newStudent);

    res.status(201).json({
        message: "Student added successfully",
        student: newStudent
    });

});

// 2. GET - Get All Students
router.get("/", (req, res) => {

    res.status(200).json(students);

});

// 3. GET - Get Student By ID
router.get("/:id", (req, res) => {

    const studentId = Number(req.params.id);

    const student = students.find(s => s.id === studentId);

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    res.status(200).json(student);

});

// 4. PUT - Update Student
router.put("/:id", (req, res) => {

    const studentId = Number(req.params.id);

    const student = students.find(s => s.id === studentId);

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    student.name = req.body.name;
    student.department = req.body.department;

    res.status(200).json({
        message: "Student updated successfully",
        student: student
    });

});

// 5. DELETE - Delete Student
router.delete("/:id", (req, res) => {

    const studentId = Number(req.params.id);

    const index = students.findIndex(s => s.id === studentId);

    if (index === -1) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    const deletedStudent = students.splice(index, 1);

    res.status(200).json({
        message: "Student deleted successfully",
        student: deletedStudent[0]
    });

});

// Export Router
export default router;