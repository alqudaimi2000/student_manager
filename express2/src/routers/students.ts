import express from 'express';
import { StudentModel } from '../models/student.js';
const router = express.Router();

// router.get('/', (req, res) => {
//     const Student =new StudentModel({
//         name: 'ahmad Doe1212',
//         email: 'ahmad.doe@example.com',
//         age: 20,
//         class: '10th Grade'
//     }); 
//     Student.save().then(() => {
//         console.log('Student saved successfully');
//     }).catch(err => {
//         console.error('Error saving student', err);
//     });
//   res.send('Hello World1212!');
// });
router.get('/', async (req, res) => {

    try {
        const students = await StudentModel.find();
        res.json(students);
        //
        res.status(200).send(students);
        
    } catch (err) {
        res.status(500).send('Error retrieving students');
    }   

});


router.put('/:id', async (req, res) => {
    try {
        const updatedStudent = await StudentModel.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!updatedStudent) {
            return res.status(404).send('Student not found');
        }   
        res.status(200).json(updatedStudent);
    } catch (err) {
        res.status(500).send('Error updating student');
    }   
});
router.post('/' , async (req, res) => {
    try {
        const newStudent = new StudentModel(req.body);  
        const savedStudent = await newStudent.save();
        res.status(201).json(savedStudent);
    } catch (err) {
        res.status(500).send('Error saving student');
    }

});

router.delete('/:id', async (req, res) => {
    try {
        const deletedStudent = await StudentModel.findByIdAndDelete(req.params.id); 
        if (!deletedStudent) {
            return res.status(404).send('Student not found');
        }   
        res.status(200).json(deletedStudent);
    } catch (err) {
        res.status(500).send('Error deleting student');
    }   
});

export default router;