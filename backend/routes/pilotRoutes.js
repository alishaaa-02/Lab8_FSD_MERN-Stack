const express = require("express");
const Pilot = require("../models/pilot");

const router = express.Router();


// ======================================================
// GET ALL PILOTS
// GET /pilots
// ======================================================

router.get("/", async (req, res) => {
    try {
        const pilots = await Pilot.find().sort({ createdAt: -1 });

        res.status(200).json(pilots);

    } catch (error) {

        res.status(500).json({
            message: "Error fetching pilots",
            error: error.message
        });
    }
});


// ======================================================
// GET ONE PILOT
// GET /pilots/:id
// ======================================================

router.get("/:id", async (req, res) => {
    try {

        const pilot = await Pilot.findById(req.params.id);

        if (!pilot) {
            return res.status(404).json({
                message: "Pilot not found"
            });
        }

        res.status(200).json(pilot);

    } catch (error) {

        res.status(500).json({
            message: "Error fetching pilot",
            error: error.message
        });
    }
});


// ======================================================
// CREATE PILOT
// POST /pilots
// ======================================================

router.post("/", async (req, res) => {

    try {

        const newPilot = new Pilot({

            // Basic Information
            name: req.body.name,
            email: req.body.email,
            phone: req.body.phone,
            dob: req.body.dob,
            gender: req.body.gender,

            // Training Information
            program: req.body.program,
            trainingMode: req.body.trainingMode,
            flightHours: req.body.flightHours,
            progress: req.body.progress,
            preferredAircraft: req.body.preferredAircraft,
            instructor: req.body.instructor,
            startDate: req.body.startDate,
            preferredTime: req.body.preferredTime,

            // Additional Information
            medicalCertificate: req.body.medicalCertificate,
            languages: req.body.languages,
            emergencyContact: req.body.emergencyContact,
            emergencyPhone: req.body.emergencyPhone,
            address: req.body.address,
            trainingStatus: req.body.trainingStatus
        });


        const savedPilot = await newPilot.save();


        res.status(201).json(savedPilot);

    } catch (error) {

        res.status(400).json({
            message: "Error creating pilot",
            error: error.message
        });
    }
});


// ======================================================
// UPDATE PILOT
// PUT /pilots/:id
// ======================================================

router.put("/:id", async (req, res) => {

    try {

        const updatedPilot = await Pilot.findByIdAndUpdate(

            req.params.id,

            {
                // Basic Information
                name: req.body.name,
                email: req.body.email,
                phone: req.body.phone,
                dob: req.body.dob,
                gender: req.body.gender,

                // Training Information
                program: req.body.program,
                trainingMode: req.body.trainingMode,
                flightHours: req.body.flightHours,
                progress: req.body.progress,
                preferredAircraft: req.body.preferredAircraft,
                instructor: req.body.instructor,
                startDate: req.body.startDate,
                preferredTime: req.body.preferredTime,

                // Additional Information
                medicalCertificate: req.body.medicalCertificate,
                languages: req.body.languages,
                emergencyContact: req.body.emergencyContact,
                emergencyPhone: req.body.emergencyPhone,
                address: req.body.address,
                trainingStatus: req.body.trainingStatus
            },

            {
                new: true,
                runValidators: true
            }
        );


        if (!updatedPilot) {

            return res.status(404).json({
                message: "Pilot not found"
            });
        }


        res.status(200).json(updatedPilot);

    } catch (error) {

        res.status(400).json({
            message: "Error updating pilot",
            error: error.message
        });
    }
});


// ======================================================
// DELETE PILOT
// DELETE /pilots/:id
// ======================================================

router.delete("/:id", async (req, res) => {

    try {

        const deletedPilot =
            await Pilot.findByIdAndDelete(req.params.id);


        if (!deletedPilot) {

            return res.status(404).json({
                message: "Pilot not found"
            });
        }


        res.status(200).json({

            message: "Pilot deleted successfully",

            pilot: deletedPilot
        });

    } catch (error) {

        res.status(500).json({
            message: "Error deleting pilot",
            error: error.message
        });
    }
});


module.exports = router;