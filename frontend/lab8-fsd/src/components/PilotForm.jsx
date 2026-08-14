import { useEffect, useState } from "react";

const API_URL = "http://localhost:3000/pilots";

function PilotForm({
    onPilotSaved,
    editingPilot,
    onCancelEdit
}) {

    // =========================================================
    // FORM DATA
    // =========================================================

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        dob: "",
        gender: "",

        program: "",
        trainingMode: "",
        flightHours: "",
        progress: "",
        preferredAircraft: "",
        instructor: "",
        startDate: "",
        preferredTime: "",

        medicalCertificate: false,

        languages: [],

        emergencyContact: "",
        emergencyPhone: "",
        address: "",

        trainingStatus: "Not Started"
    });

    // =========================================================
    // VALIDATION ERRORS
    // =========================================================

    const [errors, setErrors] = useState({});


    // =========================================================
    // LOAD PILOT DATA WHEN EDITING
    // =========================================================

    useEffect(() => {

        if (editingPilot) {

            setFormData({
                name: editingPilot.name || "",
                email: editingPilot.email || "",
                phone: editingPilot.phone || "",

                dob: editingPilot.dob
                    ? editingPilot.dob.substring(0, 10)
                    : "",

                gender: editingPilot.gender || "",

                program: editingPilot.program || "",
                trainingMode: editingPilot.trainingMode || "",

                flightHours:
                    editingPilot.flightHours ?? "",

                progress:
                    editingPilot.progress ?? "",

                preferredAircraft:
                    editingPilot.preferredAircraft || "",

                instructor:
                    editingPilot.instructor || "",

                startDate: editingPilot.startDate
                    ? editingPilot.startDate.substring(0, 10)
                    : "",

                preferredTime:
                    editingPilot.preferredTime || "",

                medicalCertificate:
                    editingPilot.medicalCertificate || false,

                languages:
                    editingPilot.languages || [],

                emergencyContact:
                    editingPilot.emergencyContact || "",

                emergencyPhone:
                    editingPilot.emergencyPhone || "",

                address:
                    editingPilot.address || "",

                trainingStatus:
                    editingPilot.trainingStatus ||
                    "Not Started"
            });

            setErrors({});
        }

    }, [editingPilot]);


    // =========================================================
    // HANDLE NORMAL INPUTS
    // =========================================================

    const handleChange = (event) => {

        const { name, value } = event.target;

        setFormData((previousData) => ({
            ...previousData,
            [name]: value
        }));

        setErrors((previousErrors) => ({
            ...previousErrors,
            [name]: ""
        }));
    };


    // =========================================================
    // HANDLE MEDICAL CERTIFICATE CHECKBOX
    // =========================================================

    const handleMedicalChange = (event) => {

        setFormData((previousData) => ({
            ...previousData,
            medicalCertificate: event.target.checked
        }));

        setErrors((previousErrors) => ({
            ...previousErrors,
            medicalCertificate: ""
        }));
    };


    // =========================================================
    // HANDLE LANGUAGE CHECKBOXES
    // =========================================================

    const handleLanguageChange = (event) => {

        const { value, checked } = event.target;

        setFormData((previousData) => {

            let updatedLanguages = [
                ...previousData.languages
            ];

            if (checked) {

                if (!updatedLanguages.includes(value)) {
                    updatedLanguages.push(value);
                }

            } else {

                updatedLanguages =
                    updatedLanguages.filter(
                        (language) =>
                            language !== value
                    );
            }

            return {
                ...previousData,
                languages: updatedLanguages
            };
        });

        setErrors((previousErrors) => ({
            ...previousErrors,
            languages: ""
        }));
    };


    // =========================================================
    // VALIDATE FORM
    // =========================================================

    const validateForm = () => {

        const newErrors = {};


        // -----------------------------------------------------
        // NAME
        // -----------------------------------------------------

        if (!formData.name.trim()) {

            newErrors.name =
                "Pilot name is required.";

        } else if (
            !/^[A-Za-z ]+$/.test(
                formData.name.trim()
            )
        ) {

            newErrors.name =
                "Name should contain only letters and spaces.";

        } else if (
            formData.name.trim().length < 3
        ) {

            newErrors.name =
                "Name must contain at least 3 characters.";
        }


        // -----------------------------------------------------
        // EMAIL
        // -----------------------------------------------------

        if (!formData.email.trim()) {

            newErrors.email =
                "Email is required.";

        } else if (
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
                formData.email.trim()
            )
        ) {

            newErrors.email =
                "Enter a valid email address.";
        }


        // -----------------------------------------------------
        // PHONE
        // -----------------------------------------------------

        if (!formData.phone.trim()) {

            newErrors.phone =
                "Phone number is required.";

        } else if (
            !/^[6-9]\d{9}$/.test(
                formData.phone.trim()
            )
        ) {

            newErrors.phone =
                "Enter a valid 10-digit Indian mobile number.";
        }


        // -----------------------------------------------------
        // DATE OF BIRTH
        // -----------------------------------------------------

        if (!formData.dob) {

            newErrors.dob =
                "Date of birth is required.";

        } else {

            const today = new Date();

            const dob = new Date(
                formData.dob + "T00:00:00"
            );

            if (dob >= today) {

                newErrors.dob =
                    "Date of birth must be in the past.";

            } else {

                // Minimum age 16
                const minimumDate = new Date();

                minimumDate.setFullYear(
                    minimumDate.getFullYear() - 16
                );

                if (dob > minimumDate) {

                    newErrors.dob =
                        "Pilot must be at least 16 years old.";
                }
            }
        }


        // -----------------------------------------------------
        // GENDER
        // -----------------------------------------------------

        if (!formData.gender) {

            newErrors.gender =
                "Please select gender.";
        }


        // -----------------------------------------------------
        // PROGRAM
        // -----------------------------------------------------

        if (!formData.program) {

            newErrors.program =
                "Please select a training program.";
        }


        // -----------------------------------------------------
        // TRAINING MODE
        // -----------------------------------------------------

        if (!formData.trainingMode) {

            newErrors.trainingMode =
                "Please select a training mode.";
        }


        // -----------------------------------------------------
        // FLIGHT HOURS
        // -----------------------------------------------------

        if (formData.flightHours === "") {

            newErrors.flightHours =
                "Flight hours are required.";

        } else if (
            Number(formData.flightHours) < 0
        ) {

            newErrors.flightHours =
                "Flight hours cannot be negative.";
        }


        // -----------------------------------------------------
        // PROGRESS
        // -----------------------------------------------------

        if (formData.progress === "") {

            newErrors.progress =
                "Training progress is required.";

        } else if (
            Number(formData.progress) < 0 ||
            Number(formData.progress) > 100
        ) {

            newErrors.progress =
                "Progress must be between 0 and 100.";
        }


        // -----------------------------------------------------
        // AIRCRAFT
        // -----------------------------------------------------

        if (!formData.preferredAircraft) {

            newErrors.preferredAircraft =
                "Please select an aircraft.";
        }


        // -----------------------------------------------------
        // INSTRUCTOR
        // -----------------------------------------------------

        if (!formData.instructor) {

            newErrors.instructor =
                "Please select an instructor.";
        }


        // -----------------------------------------------------
        // START DATE
        // -----------------------------------------------------

        if (!formData.startDate) {

            newErrors.startDate =
                "Training start date is required.";

        } else {

            const startDate =
                new Date(
                    formData.startDate + "T00:00:00"
                );

            if (isNaN(startDate.getTime())) {

                newErrors.startDate =
                    "Please enter a valid date.";
            }
        }


        // -----------------------------------------------------
        // PREFERRED TIME
        // -----------------------------------------------------

        if (!formData.preferredTime) {

            newErrors.preferredTime =
                "Please select a preferred time.";
        }


        // -----------------------------------------------------
        // MEDICAL CERTIFICATE
        // -----------------------------------------------------

        if (!formData.medicalCertificate) {

            newErrors.medicalCertificate =
                "Medical certificate confirmation is required.";
        }


        // -----------------------------------------------------
        // LANGUAGES
        // -----------------------------------------------------

        if (formData.languages.length === 0) {

            newErrors.languages =
                "Select at least one language.";
        }


        // -----------------------------------------------------
        // EMERGENCY CONTACT
        // -----------------------------------------------------

        if (!formData.emergencyContact.trim()) {

            newErrors.emergencyContact =
                "Emergency contact name is required.";

        } else if (
            !/^[A-Za-z ]+$/.test(
                formData.emergencyContact.trim()
            )
        ) {

            newErrors.emergencyContact =
                "Enter a valid name.";
        }


        // -----------------------------------------------------
        // EMERGENCY PHONE
        // -----------------------------------------------------

        if (!formData.emergencyPhone.trim()) {

            newErrors.emergencyPhone =
                "Emergency phone is required.";

        } else if (
            !/^[6-9]\d{9}$/.test(
                formData.emergencyPhone.trim()
            )
        ) {

            newErrors.emergencyPhone =
                "Enter a valid 10-digit phone number.";
        }


        // -----------------------------------------------------
        // ADDRESS
        // -----------------------------------------------------

        if (!formData.address.trim()) {

            newErrors.address =
                "Address is required.";

        } else if (
            formData.address.trim().length < 10
        ) {

            newErrors.address =
                "Please enter a complete address.";
        }


        // -----------------------------------------------------
        // TRAINING STATUS
        // -----------------------------------------------------

        if (!formData.trainingStatus) {

            newErrors.trainingStatus =
                "Please select training status.";
        }


        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };


    // =========================================================
    // SUBMIT FORM
    // =========================================================

    const handleSubmit = async (event) => {

        event.preventDefault();

        const isValid = validateForm();

        if (!isValid) {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

            return;
        }


        // =====================================================
        // DATA TO SEND TO EXPRESS
        // =====================================================

        const pilotData = {

            name: formData.name.trim(),

            email: formData.email.trim(),

            phone: formData.phone.trim(),

            dob: formData.dob,

            gender: formData.gender,

            program: formData.program,

            trainingMode: formData.trainingMode,

            flightHours:
                Number(formData.flightHours),

            progress:
                Number(formData.progress),

            preferredAircraft:
                formData.preferredAircraft,

            instructor:
                formData.instructor,

            startDate:
                formData.startDate,

            preferredTime:
                formData.preferredTime,

            medicalCertificate:
                formData.medicalCertificate,

            languages:
                formData.languages,

            emergencyContact:
                formData.emergencyContact.trim(),

            emergencyPhone:
                formData.emergencyPhone.trim(),

            address:
                formData.address.trim(),

            trainingStatus:
                formData.trainingStatus
        };


        try {

            // =================================================
            // CREATE OR UPDATE
            // =================================================

            const url = editingPilot
                ? `${API_URL}/${editingPilot._id}`
                : API_URL;

            const method = editingPilot
                ? "PUT"
                : "POST";


            const response = await fetch(
                url,
                {
                    method: method,

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify(pilotData)
                }
            );


            const data =
                await response.json();


            // =================================================
            // HANDLE BACKEND ERROR
            // =================================================

            if (!response.ok) {

                console.error(
                    "Backend error:",
                    data
                );

                alert(
                    data.message ||
                    "Unable to save pilot."
                );

                return;
            }


            // =================================================
            // SUCCESS
            // =================================================

            alert(
                editingPilot
                    ? "Pilot updated successfully!"
                    : "Pilot registered successfully!"
            );


            // Tell App.jsx to refresh
            onPilotSaved(data);


            // Reset form
            resetForm();


        } catch (error) {

            console.error(
                "Connection error:",
                error
            );

            alert(
                "Unable to connect to the backend server. Make sure Express and MongoDB are running."
            );
        }
    };


    // =========================================================
    // RESET FORM
    // =========================================================

    const resetForm = () => {

        setFormData({

            name: "",
            email: "",
            phone: "",
            dob: "",
            gender: "",

            program: "",
            trainingMode: "",
            flightHours: "",
            progress: "",
            preferredAircraft: "",
            instructor: "",
            startDate: "",
            preferredTime: "",

            medicalCertificate: false,

            languages: [],

            emergencyContact: "",
            emergencyPhone: "",
            address: "",

            trainingStatus: "Not Started"
        });

        setErrors({});
    };


    // =========================================================
    // UI
    // =========================================================

    return (

        <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8">

            {/* =================================================
                HEADER
            ================================================= */}

            <div className="mb-8">

                <h2 className="text-2xl md:text-3xl font-bold text-slate-800">

                    {editingPilot
                        ? "Update Pilot Details"
                        : "Pilot Registration Form"}

                </h2>

                <p className="text-slate-500 mt-2">

                    Enter the pilot's personal and training
                    information.

                </p>

            </div>


            <form
                onSubmit={handleSubmit}
                className="space-y-8"
            >


                {/* =================================================
                    PERSONAL INFORMATION
                ================================================= */}

                <section>

                    <h3 className="text-xl font-bold text-blue-700 border-b pb-2 mb-5">

                        1. Personal Information

                    </h3>


                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">


                        {/* FULL NAME */}

                        <div>

                            <label className="block font-semibold text-slate-700 mb-2">

                                Full Name *

                            </label>

                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Enter full name"
                                className={`w-full px-4 py-3 rounded-lg border outline-none focus:ring-2 focus:ring-blue-500 ${
                                    errors.name
                                        ? "border-red-500"
                                        : "border-slate-300"
                                }`}
                            />

                            {errors.name && (

                                <p className="text-red-500 text-sm mt-1">

                                    {errors.name}

                                </p>

                            )}

                        </div>


                        {/* EMAIL */}

                        <div>

                            <label className="block font-semibold text-slate-700 mb-2">

                                Email *

                            </label>

                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="example@email.com"
                                className={`w-full px-4 py-3 rounded-lg border outline-none focus:ring-2 focus:ring-blue-500 ${
                                    errors.email
                                        ? "border-red-500"
                                        : "border-slate-300"
                                }`}
                            />

                            {errors.email && (

                                <p className="text-red-500 text-sm mt-1">

                                    {errors.email}

                                </p>

                            )}

                        </div>


                        {/* PHONE */}

                        <div>

                            <label className="block font-semibold text-slate-700 mb-2">

                                Phone Number *

                            </label>

                            <input
                                type="tel"
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                placeholder="10-digit mobile number"
                                maxLength="10"
                                className={`w-full px-4 py-3 rounded-lg border outline-none focus:ring-2 focus:ring-blue-500 ${
                                    errors.phone
                                        ? "border-red-500"
                                        : "border-slate-300"
                                }`}
                            />

                            {errors.phone && (

                                <p className="text-red-500 text-sm mt-1">

                                    {errors.phone}

                                </p>

                            )}

                        </div>


                        {/* DOB */}

                        <div>

                            <label className="block font-semibold text-slate-700 mb-2">

                                Date of Birth *

                            </label>

                            <input
                                type="date"
                                name="dob"
                                value={formData.dob}
                                onChange={handleChange}
                                className={`w-full px-4 py-3 rounded-lg border outline-none focus:ring-2 focus:ring-blue-500 ${
                                    errors.dob
                                        ? "border-red-500"
                                        : "border-slate-300"
                                }`}
                            />

                            {errors.dob && (

                                <p className="text-red-500 text-sm mt-1">

                                    {errors.dob}

                                </p>

                            )}

                        </div>

                    </div>


                    {/* GENDER */}

                    <div className="mt-5">

                        <label className="block font-semibold text-slate-700 mb-3">

                            Gender *

                        </label>

                        <div className="flex flex-wrap gap-6">

                            {[
                                "Male",
                                "Female",
                                "Other"
                            ].map((option) => (

                                <label
                                    key={option}
                                    className="flex items-center gap-2 cursor-pointer"
                                >

                                    <input
                                        type="radio"
                                        name="gender"
                                        value={option}
                                        checked={
                                            formData.gender ===
                                            option
                                        }
                                        onChange={handleChange}
                                        className="w-4 h-4"
                                    />

                                    {option}

                                </label>

                            ))}

                        </div>

                        {errors.gender && (

                            <p className="text-red-500 text-sm mt-1">

                                {errors.gender}

                            </p>

                        )}

                    </div>

                </section>


                {/* =================================================
                    TRAINING INFORMATION
                ================================================= */}

                <section>

                    <h3 className="text-xl font-bold text-blue-700 border-b pb-2 mb-5">

                        2. Training Information

                    </h3>


                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">


                        {/* PROGRAM */}

                        <div>

                            <label className="block font-semibold text-slate-700 mb-2">

                                Training Program *

                            </label>

                            <select
                                name="program"
                                value={formData.program}
                                onChange={handleChange}
                                className={`w-full px-4 py-3 rounded-lg border bg-white outline-none focus:ring-2 focus:ring-blue-500 ${
                                    errors.program
                                        ? "border-red-500"
                                        : "border-slate-300"
                                }`}
                            >

                                <option value="">
                                    Select Training Program
                                </option>

                                <option value="PPL">
                                    Private Pilot License (PPL)
                                </option>

                                <option value="CPL">
                                    Commercial Pilot License (CPL)
                                </option>

                                <option value="Instrument Rating">
                                    Instrument Rating
                                </option>

                                <option value="Flight Instructor">
                                    Flight Instructor
                                </option>

                            </select>

                            {errors.program && (

                                <p className="text-red-500 text-sm mt-1">

                                    {errors.program}

                                </p>

                            )}

                        </div>


                        {/* AIRCRAFT */}

                        <div>

                            <label className="block font-semibold text-slate-700 mb-2">

                                Preferred Aircraft *

                            </label>

                            <select
                                name="preferredAircraft"
                                value={formData.preferredAircraft}
                                onChange={handleChange}
                                className={`w-full px-4 py-3 rounded-lg border bg-white outline-none focus:ring-2 focus:ring-blue-500 ${
                                    errors.preferredAircraft
                                        ? "border-red-500"
                                        : "border-slate-300"
                                }`}
                            >

                                <option value="">
                                    Select Aircraft
                                </option>

                                <option value="Cessna 172">
                                    Cessna 172
                                </option>

                                <option value="Piper PA-28">
                                    Piper PA-28
                                </option>

                                <option value="Diamond DA40">
                                    Diamond DA40
                                </option>

                                <option value="Boeing 737">
                                    Boeing 737
                                </option>

                                <option value="Airbus A320">
                                    Airbus A320
                                </option>

                            </select>

                            {errors.preferredAircraft && (

                                <p className="text-red-500 text-sm mt-1">

                                    {errors.preferredAircraft}

                                </p>

                            )}

                        </div>


                        {/* FLIGHT HOURS */}

                        <div>

                            <label className="block font-semibold text-slate-700 mb-2">

                                Flight Hours *

                            </label>

                            <input
                                type="number"
                                name="flightHours"
                                value={formData.flightHours}
                                onChange={handleChange}
                                min="0"
                                step="0.5"
                                placeholder="Example: 125.5"
                                className={`w-full px-4 py-3 rounded-lg border outline-none focus:ring-2 focus:ring-blue-500 ${
                                    errors.flightHours
                                        ? "border-red-500"
                                        : "border-slate-300"
                                }`}
                            />

                            {errors.flightHours && (

                                <p className="text-red-500 text-sm mt-1">

                                    {errors.flightHours}

                                </p>

                            )}

                        </div>


                        {/* PROGRESS */}

                        <div>

                            <label className="block font-semibold text-slate-700 mb-2">

                                Training Progress (%) *

                            </label>

                            <input
                                type="number"
                                name="progress"
                                value={formData.progress}
                                onChange={handleChange}
                                min="0"
                                max="100"
                                step="1"
                                placeholder="0 - 100"
                                className={`w-full px-4 py-3 rounded-lg border outline-none focus:ring-2 focus:ring-blue-500 ${
                                    errors.progress
                                        ? "border-red-500"
                                        : "border-slate-300"
                                }`}
                            />

                            {errors.progress && (

                                <p className="text-red-500 text-sm mt-1">

                                    {errors.progress}

                                </p>

                            )}

                        </div>


                        {/* INSTRUCTOR */}

                        <div>

                            <label className="block font-semibold text-slate-700 mb-2">

                                Instructor *

                            </label>

                            <select
                                name="instructor"
                                value={formData.instructor}
                                onChange={handleChange}
                                className={`w-full px-4 py-3 rounded-lg border bg-white outline-none focus:ring-2 focus:ring-blue-500 ${
                                    errors.instructor
                                        ? "border-red-500"
                                        : "border-slate-300"
                                }`}
                            >

                                <option value="">
                                    Select Instructor
                                </option>

                                <option value="Captain Sharma">
                                    Captain Sharma
                                </option>

                                <option value="Captain Arjun">
                                    Captain Arjun
                                </option>

                                <option value="Captain Mehta">
                                    Captain Mehta
                                </option>

                                <option value="Captain Singh">
                                    Captain Singh
                                </option>

                            </select>

                            {errors.instructor && (

                                <p className="text-red-500 text-sm mt-1">

                                    {errors.instructor}

                                </p>

                            )}

                        </div>


                        {/* START DATE */}

                        <div>

                            <label className="block font-semibold text-slate-700 mb-2">

                                Training Start Date *

                            </label>

                            <input
                                type="date"
                                name="startDate"
                                value={formData.startDate}
                                onChange={handleChange}
                                className={`w-full px-4 py-3 rounded-lg border outline-none focus:ring-2 focus:ring-blue-500 ${
                                    errors.startDate
                                        ? "border-red-500"
                                        : "border-slate-300"
                                }`}
                            />

                            {errors.startDate && (

                                <p className="text-red-500 text-sm mt-1">

                                    {errors.startDate}

                                </p>

                            )}

                        </div>


                        {/* TIME */}

                        <div>

                            <label className="block font-semibold text-slate-700 mb-2">

                                Preferred Training Time *

                            </label>

                            <input
                                type="time"
                                name="preferredTime"
                                value={formData.preferredTime}
                                onChange={handleChange}
                                className={`w-full px-4 py-3 rounded-lg border outline-none focus:ring-2 focus:ring-blue-500 ${
                                    errors.preferredTime
                                        ? "border-red-500"
                                        : "border-slate-300"
                                }`}
                            />

                            {errors.preferredTime && (

                                <p className="text-red-500 text-sm mt-1">

                                    {errors.preferredTime}

                                </p>

                            )}

                        </div>

                    </div>


                    {/* TRAINING MODE */}

                    <div className="mt-5">

                        <label className="block font-semibold text-slate-700 mb-3">

                            Training Mode *

                        </label>

                        <div className="flex flex-wrap gap-6">

                            {[
                                "Ground Training",
                                "Flight Training",
                                "Ground + Flight"
                            ].map((option) => (

                                <label
                                    key={option}
                                    className="flex items-center gap-2 cursor-pointer"
                                >

                                    <input
                                        type="radio"
                                        name="trainingMode"
                                        value={option}
                                        checked={
                                            formData.trainingMode ===
                                            option
                                        }
                                        onChange={handleChange}
                                        className="w-4 h-4"
                                    />

                                    {option}

                                </label>

                            ))}

                        </div>

                        {errors.trainingMode && (

                            <p className="text-red-500 text-sm mt-1">

                                {errors.trainingMode}

                            </p>

                        )}

                    </div>

                </section>


                {/* =================================================
                    ADDITIONAL INFORMATION
                ================================================= */}

                <section>

                    <h3 className="text-xl font-bold text-blue-700 border-b pb-2 mb-5">

                        3. Additional Information

                    </h3>


                    {/* MEDICAL CERTIFICATE */}

                    <div className="mb-6">

                        <label className="flex items-center gap-3 cursor-pointer">

                            <input
                                type="checkbox"
                                name="medicalCertificate"
                                checked={
                                    formData.medicalCertificate
                                }
                                onChange={handleMedicalChange}
                                className="w-5 h-5"
                            />

                            <span className="font-semibold text-slate-700">

                                I have a valid medical certificate *

                            </span>

                        </label>

                        {errors.medicalCertificate && (

                            <p className="text-red-500 text-sm mt-1">

                                {errors.medicalCertificate}

                            </p>

                        )}

                    </div>


                    {/* LANGUAGES */}

                    <div className="mb-6">

                        <label className="block font-semibold text-slate-700 mb-3">

                            Languages Known *

                        </label>

                        <div className="flex flex-wrap gap-5">

                            {[
                                "English",
                                "Hindi",
                                "Bengali",
                                "Tamil",
                                "French"
                            ].map((language) => (

                                <label
                                    key={language}
                                    className="flex items-center gap-2 cursor-pointer"
                                >

                                    <input
                                        type="checkbox"
                                        value={language}
                                        checked={
                                            formData.languages.includes(
                                                language
                                            )
                                        }
                                        onChange={
                                            handleLanguageChange
                                        }
                                        className="w-4 h-4"
                                    />

                                    {language}

                                </label>

                            ))}

                        </div>

                        {errors.languages && (

                            <p className="text-red-500 text-sm mt-1">

                                {errors.languages}

                            </p>

                        )}

                    </div>


                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">


                        {/* EMERGENCY CONTACT */}

                        <div>

                            <label className="block font-semibold text-slate-700 mb-2">

                                Emergency Contact Name *

                            </label>

                            <input
                                type="text"
                                name="emergencyContact"
                                value={formData.emergencyContact}
                                onChange={handleChange}
                                placeholder="Contact person's name"
                                className={`w-full px-4 py-3 rounded-lg border outline-none focus:ring-2 focus:ring-blue-500 ${
                                    errors.emergencyContact
                                        ? "border-red-500"
                                        : "border-slate-300"
                                }`}
                            />

                            {errors.emergencyContact && (

                                <p className="text-red-500 text-sm mt-1">

                                    {errors.emergencyContact}

                                </p>

                            )}

                        </div>


                        {/* EMERGENCY PHONE */}

                        <div>

                            <label className="block font-semibold text-slate-700 mb-2">

                                Emergency Phone *

                            </label>

                            <input
                                type="tel"
                                name="emergencyPhone"
                                value={formData.emergencyPhone}
                                onChange={handleChange}
                                maxLength="10"
                                placeholder="10-digit number"
                                className={`w-full px-4 py-3 rounded-lg border outline-none focus:ring-2 focus:ring-blue-500 ${
                                    errors.emergencyPhone
                                        ? "border-red-500"
                                        : "border-slate-300"
                                }`}
                            />

                            {errors.emergencyPhone && (

                                <p className="text-red-500 text-sm mt-1">

                                    {errors.emergencyPhone}

                                </p>

                            )}

                        </div>

                    </div>


                    {/* ADDRESS */}

                    <div className="mt-5">

                        <label className="block font-semibold text-slate-700 mb-2">

                            Address *

                        </label>

                        <textarea
                            name="address"
                            value={formData.address}
                            onChange={handleChange}
                            rows="4"
                            placeholder="Enter complete address"
                            className={`w-full px-4 py-3 rounded-lg border outline-none focus:ring-2 focus:ring-blue-500 resize-none ${
                                errors.address
                                    ? "border-red-500"
                                    : "border-slate-300"
                            }`}
                        />

                        {errors.address && (

                            <p className="text-red-500 text-sm mt-1">

                                {errors.address}

                            </p>

                        )}

                    </div>


                    {/* TRAINING STATUS */}

                    <div className="mt-5">

                        <label className="block font-semibold text-slate-700 mb-2">

                            Training Status *

                        </label>

                        <select
                            name="trainingStatus"
                            value={formData.trainingStatus}
                            onChange={handleChange}
                            className={`w-full md:w-1/2 px-4 py-3 rounded-lg border bg-white outline-none focus:ring-2 focus:ring-blue-500 ${
                                errors.trainingStatus
                                    ? "border-red-500"
                                    : "border-slate-300"
                            }`}
                        >

                            <option value="Not Started">
                                Not Started
                            </option>

                            <option value="Active">
                                Active
                            </option>

                            <option value="On Hold">
                                On Hold
                            </option>

                            <option value="Completed">
                                Completed
                            </option>

                        </select>

                        {errors.trainingStatus && (

                            <p className="text-red-500 text-sm mt-1">

                                {errors.trainingStatus}

                            </p>

                        )}

                    </div>

                </section>


                {/* =================================================
                    BUTTONS
                ================================================= */}

                <div className="flex flex-col sm:flex-row gap-4 pt-4">

                    <button
                        type="submit"
                        className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition"
                    >

                        {editingPilot
                            ? "Update Pilot"
                            : "Register Pilot"}

                    </button>


                    <button
                        type="button"
                        onClick={resetForm}
                        className="sm:w-40 bg-slate-500 hover:bg-slate-600 text-white font-bold py-3 px-6 rounded-lg transition"
                    >

                        Clear Form

                    </button>


                    {editingPilot && (

                        <button
                            type="button"
                            onClick={onCancelEdit}
                            className="sm:w-40 bg-red-500 hover:bg-red-600 text-white font-bold py-3 px-6 rounded-lg transition"
                        >

                            Cancel Edit

                        </button>

                    )}

                </div>

            </form>

        </div>
    );
}

export default PilotForm;