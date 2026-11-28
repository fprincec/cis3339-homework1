
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const path = require('path');

require('dotenv').config({
    path: path.join(__dirname, '.env')
});

const Student = require('./models/Student');
const Course = require('./models/Course');
const Enrollment = require('./models/Enrollment');
const app = express();

app.use(cors());
app.use(express.json());

// Test backend connection
app.get('/api/health', (req, res) => {
    res.json({
        status: 'ok',
        database: mongoose.connection.readyState === 1
            ? 'connected'
            : 'disconnected'
    });
});

// Get all students or search by name
app.get('/api/students', async (req, res) => {
    try {
        const { name } = req.query;

        const filter = name ? { name: name } : {};

        const students = await Student.find(filter)
            .sort({ name: 1 });

        res.json(students);
    } catch (error) {
        res.status(500).json({
            error: 'Unable to retrieve students'
        });
    }
});

// Add a student
app.post('/api/students', async (req, res) => {
    try {
        const { name, studentId, phone, zip } = req.body;

        const fields = [name, studentId, phone, zip];

        if (fields.some(value =>
            typeof value !== 'string' || !value.trim()
        )) {
            return res.status(400).json({
                error: 'All student fields are required'
            });
        }

        const student = await Student.create({
            name,
            studentId,
            phone,
            zip
        });

        res.status(201).json({
            message: 'Student added successfully',
            student
        });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                error: 'Student ID already exists'
            });
        }

        if (error.name === 'ValidationError') {
            return res.status(400).json({
                error: error.message
            });
        }

        res.status(500).json({
            error: 'Unable to add student'
        });
    }
});


// Delete a student and associated enrollments
app.delete('/api/students/:studentId', async (req, res) => {
    try {
        const student = await Student.findOneAndDelete({
            studentId: req.params.studentId
        });

        if (!student) {
            return res.status(404).json({
                error: 'Student not found'
            });
        }

        await Enrollment.deleteMany({
            studentId: student.studentId
        });

        res.json({
            message: 'Student deleted successfully'
        });

    } catch (error) {
        res.status(500).json({
            error: 'Unable to delete student'
        });
    }
});


// Get all courses
app.get('/api/courses', async (req, res) => {
    try {
        const courses = await Course.find()
            .sort({ courseId: 1 });

        res.json(courses);
    } catch (error) {
        res.status(500).json({
            error: 'Unable to retrieve courses'
        });
    }
});

// Add a course
app.post('/api/courses', async (req, res) => {
    try {
        const { courseId, courseName } = req.body;

        const fields = [courseId, courseName];

        if (fields.some(value =>
            typeof value !== 'string' || !value.trim()
        )) {
            return res.status(400).json({
                error: 'All course fields are required'
            });
        }

        const course = await Course.create({
            courseId,
            courseName
        });

        res.status(201).json({
            message: 'Course added successfully',
            course
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                error: 'Course ID already exists'
            });
        }

        if (error.name === 'ValidationError') {
            return res.status(400).json({
                error: error.message
            });
        }

        res.status(500).json({
            error: 'Unable to add course'
        });
    }
});


// Delete a course and associated enrollments
app.delete('/api/courses/:courseId', async (req, res) => {
    try {
        const course = await Course.findOneAndDelete({
            courseId: req.params.courseId
        });

        if (!course) {
            return res.status(404).json({
                error: 'Course not found'
            });
        }

        await Enrollment.deleteMany({
            courseId: course.courseId
        });

        res.json({
            message: 'Course deleted successfully'
        });

    } catch (error) {
        res.status(500).json({
            error: 'Unable to delete course'
        });
    }
});


// Enroll a student in a course
app.post('/api/enrollments', async (req, res) => {
    try {
        const { studentId, courseId } = req.body;

        const fields = [studentId, courseId];

        if (fields.some(value =>
            typeof value !== 'string' || !value.trim()
        )) {
            return res.status(400).json({
                error: 'Student and course are required'
            });
        }

        const student = await Student.findOne({
            studentId: studentId.trim()
        });

        if (!student) {
            return res.status(404).json({
                error: 'Student not found'
            });
        }

        const course = await Course.findOne({
            courseId: courseId.trim()
        });

        if (!course) {
            return res.status(404).json({
                error: 'Course not found'
            });
        }

        const enrollment = await Enrollment.create({
            studentId: student.studentId,
            courseId: course.courseId
        });

        res.status(201).json({
            message: 'Student enrolled successfully',
            enrollment
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                error: 'Student is already enrolled in this course'
            });
        }

        res.status(500).json({
            error: 'Unable to enroll student'
        });
    }
});

// Get all students enrolled in a course
app.get('/api/enrollments/:courseId', async (req, res) => {
    try {
        const course = await Course.findOne({
            courseId: req.params.courseId
        });

        if (!course) {
            return res.status(404).json({
                error: 'Course not found'
            });
        }

        const enrollments = await Enrollment.find({
            courseId: course.courseId
        });

        const studentIds = enrollments.map(
            enrollment => enrollment.studentId
        );

        const students = await Student.find({
            studentId: { $in: studentIds }
        }).sort({ name: 1 });

        res.json(students);

    } catch (error) {
        res.status(500).json({
            error: 'Unable to retrieve enrolled students'
        });
    }
});
// Return JSON for unknown API endpoints
app.use('/api', (req, res) => {
    res.status(404).json({
        error: 'API endpoint not found'
    });
});

// Serve the Vue production build
const frontendPath = path.join(
    __dirname, '../frontend/dist'
);

app.use(express.static(frontendPath));

// Support refreshing Vue Router pages
app.get(/^\/(?:courses|enrollments)?\/?$/, (req, res) => {
    res.sendFile(
        path.join(frontendPath, 'index.html')
    );
});

// Connect to MongoDB and start server
const PORT = process.env.PORT || 3000;

async function startServer() {
    try {
        await mongoose.connect(process.env.MONGODB_URI);

        await Student.init();
        await Course.init();
        await Enrollment.init();
        console.log('Connected to MongoDB');

        app.listen(PORT, () => {
            console.log(
                `Server is running on http://localhost:${PORT}`
            );
        });
    } catch (error) {
        console.error('Startup error:', error.message);
        process.exit(1);
    }
}

startServer();
