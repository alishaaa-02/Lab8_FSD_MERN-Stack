const mongoose = require("mongoose");

const pilotSchema = new mongoose.Schema(
    {
        // Basic Information
        name: {
            type: String,
            required: true,
            trim: true
        },

        email: {
            type: String,
            required: true,
            trim: true,
            lowercase: true
        },

        phone: {
            type: String,
            required: true,
            trim: true
        },

        dob: {
            type: Date,
            required: true
        },

        gender: {
            type: String,
            required: true,
            enum: ["Male", "Female", "Other"]
        },

        // Training Information
        program: {
            type: String,
            required: true,
            enum: [
                "PPL",
                "CPL",
                "Instrument Rating",
                "Flight Instructor"
            ]
        },

        trainingMode: {
            type: String,
            required: true,
            enum: [
                "Ground Training",
                "Flight Training",
                "Ground + Flight"
            ]
        },

        flightHours: {
            type: Number,
            required: true,
            min: 0
        },

        progress: {
            type: Number,
            required: true,
            min: 0,
            max: 100
        },

        preferredAircraft: {
            type: String,
            required: true
        },

        instructor: {
            type: String,
            required: true
        },

        startDate: {
            type: Date,
            required: true
        },

        preferredTime: {
            type: String,
            required: true
        },

        // Additional Information
        medicalCertificate: {
            type: Boolean,
            required: true
        },

        languages: {
            type: [String],
            default: []
        },

        emergencyContact: {
            type: String,
            required: true,
            trim: true
        },

        emergencyPhone: {
            type: String,
            required: true,
            trim: true
        },

        address: {
            type: String,
            required: true,
            trim: true
        },

        trainingStatus: {
            type: String,
            required: true,
            enum: [
                "Not Started",
                "Active",
                "On Hold",
                "Completed"
            ]
        }
    },
    {
        timestamps: true
    }
);

const Pilot = mongoose.model("Pilot", pilotSchema);

module.exports = Pilot;