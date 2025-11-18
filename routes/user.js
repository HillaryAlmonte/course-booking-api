const express = require('express');
const userController = require('../controllers/user');
//Import the auth module and deconstruct it to get our verify method.
const { verify } = require("../auth");

const router = express.Router();

router.post("/check-email", userController.checkEmailExists);

router.post("/register", userController.registerUser);

router.post("/login", userController.loginUser);

/*
router.post("/details", verify, (req, res)=>{
    // Handler function has access to the request object.
    // Handler function should have access to "req.user" data if the the given token to the route is legitimate. This is possible because of the "next" function in the verify function found inside the "auth.js" file.
    // console.log("result from details route:")
    // console.log(req.user);

    userController.getProfile(req.user.id).then(resultFromController => res.send(resultFromController));
});
*/
// The "getProfile" controller method is passed as middleware, the controller will have access to the "req" and "res" objects.
// This will also make our code look cleaner and easier to read as our routes no longer deal with logic.
// All business logic will now be handled by the controller.
router.get("/details", verify, userController.getProfile);

module.exports = router;