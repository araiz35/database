const express = require('express');
const mongoose = require('mongoose');

const app = express();

app.use(express.json());

// Serve frontend files
app.use(express.static('public'));

// Connect MongoDB
mongoose.connect('mongodb://localhost:27017/schoolDB')
.then(function() {
    console.log('Connected to MongoDB successfully!');
})
.catch(function(error) {
    console.log('Connection failed:', error);
});

// Student Schema
const studentSchema = new mongoose.Schema({
    name: String,
    rollNumber: String,
    semester: Number,
    marks: Number
});

// Student Model
const Student = mongoose.model('Student', studentSchema);

// Home Route
app.get('/', function(req, res) {
    res.send('Server is connected to MongoDB!');
});

// CREATE Student
app.post('/students', async function(req, res) {
    try {

        const newStudent = new Student({
            name: req.body.name,
            rollNumber: req.body.rollNumber,
            semester: req.body.semester,
            marks: req.body.marks
        });

        await newStudent.save();

        res.json({
            message: 'Student saved!',
            student: newStudent
        });

    } catch(error) {

        res.json({
            message: 'Error saving student',
            error: error.message
        });

    }
});

// READ All Students
app.get('/students', async function(req, res) {

    try {

        const allStudents = await Student.find();

        res.json(allStudents);

    } catch(error) {

        res.json({
            message: 'Error fetching students',
            error: error.message
        });

    }

});

// UPDATE Student
app.put('/students/:id', async function(req, res) {

    try {

        const updated = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.json(updated);

    } catch(error) {

        res.json({
            message: 'Error updating',
            error: error.message
        });

    }

});

// DELETE Student
app.delete('/students/:id', async function(req, res) {

    try {

        await Student.findByIdAndDelete(req.params.id);

        res.json({
            message: 'Student deleted successfully!'
        });

    } catch(error) {

        res.json({
            message: 'Error deleting',
            error: error.message
        });

    }

});

// Start Server
app.listen(3000, function() {

    console.log('Server running at http://localhost:3000');

});
