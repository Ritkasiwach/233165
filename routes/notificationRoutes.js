const express = require("express");
const router = express.Router();

const {
    getTopNotifications,
    getVehiclesOptimal
} = require("../controllers/notificationController");


router.get("/notifications/top", getTopNotifications);
router.get("/vehicles/optimal", getVehiclesOptimal);

module.exports = router;