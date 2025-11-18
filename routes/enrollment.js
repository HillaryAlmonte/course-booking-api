const express = require('express');
const enrollmentController = require('../controllers/enrollment');
const auth = require("../auth");

const { verify } = auth;

//[SECTION] Route to enroll user to a course
router.post('/enroll', verify, enrollmentController.enroll);

//[SECTION] Route to get the user's enrollements array
router.get('/get-enrollments', verify, userController.getEnrollments);

module.exports = router; 