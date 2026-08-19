import { useEffect, useState } from "react";
import PilotForm from "./components/PilotForm";

const API_URL = "http://localhost:3000/pilots";

function App() {

    // ==========================================
    // STATE
    // ==========================================

    const [pilots, setPilots] = useState([]);

    const [editingPilot, setEditingPilot] = useState(null);

    const [loading, setLoading] = useState(true);


    // ==========================================
    // GET ALL PILOTS
    // ==========================================

    const fetchPilots = async () => {

        try {

            setLoading(true);

            const response = await fetch(API_URL);

            if (!response.ok) {
                throw new Error("Failed to fetch pilots");
            }

            const data = await response.json();

            setPilots(data);

        } catch (error) {

            console.error("Error fetching pilots:", error);

            alert(
                "Unable to fetch pilots. Make sure the backend server is running."
            );

        } finally {

            setLoading(false);
        }
    };


    // ==========================================
    // LOAD PILOTS WHEN PAGE OPENS
    // ==========================================

    useEffect(() => {

        fetchPilots();

    }, []);


    // ==========================================
    // AFTER PILOT IS ADDED / UPDATED
    // ==========================================

    const handlePilotSaved = () => {

        // Reload data from MongoDB
        fetchPilots();

        // Exit edit mode
        setEditingPilot(null);
    };


    // ==========================================
    // EDIT PILOT
    // ==========================================

    const handleEdit = async (pilot) => {
    try {
        const pilotId = pilot._id || pilot.id;

        const response = await fetch(
            `${API_URL}/${pilotId}`
        );

        if (!response.ok) {
            throw new Error("Failed to fetch pilot details");
        }

        const completePilot = await response.json();

        setEditingPilot(completePilot);

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    } catch (error) {
        console.error(
            "Error loading pilot details:",
            error
        );

        alert("Unable to load pilot details.");
    }
};


    // ==========================================
    // CANCEL EDIT
    // ==========================================

    const handleCancelEdit = () => {

        setEditingPilot(null);
    };


    // ==========================================
    // DELETE PILOT
    // ==========================================

    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this pilot?"
        );

        if (!confirmDelete) {
            return;
        }


        try {

            const response = await fetch(
                `${API_URL}/${id}`,
                {
                    method: "DELETE"
                }
            );


            const data = await response.json();


            if (!response.ok) {

                alert(
                    data.message ||
                    "Unable to delete pilot."
                );

                return;
            }


            alert("Pilot deleted successfully!");

            // Refresh list
            fetchPilots();


            // If deleted pilot was being edited
            if (
                editingPilot &&
                editingPilot._id === id
            ) {

                setEditingPilot(null);
            }


        } catch (error) {

            console.error(
                "Error deleting pilot:",
                error
            );

            alert(
                "Unable to connect to the backend."
            );
        }
    };


    // ==========================================
    // UI
    // ==========================================

    return (

        <div className="min-h-screen bg-slate-100">

            {/* ==================================
                HEADER
            ================================== */}

            <header className="bg-slate-900 text-white shadow-lg">

                <div className="max-w-7xl mx-auto px-6 py-6">

                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

                        <div>

                            <h1 className="text-3xl md:text-4xl font-bold">

                                ✈️ SkyTrack Aviation Academy

                            </h1>

                            <p className="text-slate-300 mt-2">

                                Pilot Training & Progress Tracking System

                            </p>

                        </div>


                        {/* PILOT COUNT */}

                        <div className="bg-blue-600 px-5 py-3 rounded-xl text-center">

                            <p className="text-sm text-blue-100">

                                Registered Pilots

                            </p>

                            <p className="text-3xl font-bold">

                                {pilots.length}

                            </p>

                        </div>

                    </div>

                </div>

            </header>


            {/* ==================================
                MAIN CONTENT
            ================================== */}

            <main className="max-w-7xl mx-auto px-4 md:px-6 py-8">


                {/* ==================================
                    FORM
                ================================== */}

                <div className="max-w-5xl mx-auto">

                    <PilotForm
                        onPilotSaved={handlePilotSaved}
                        editingPilot={editingPilot}
                        onCancelEdit={handleCancelEdit}
                    />

                </div>


                {/* ==================================
                    PILOT LIST
                ================================== */}

                <section className="mt-12">


                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">

                        <div>

                            <h2 className="text-3xl font-bold text-slate-800">

                                Registered Pilots

                            </h2>

                            <p className="text-slate-500 mt-1">

                                Manage pilot training records

                            </p>

                        </div>


                        <button
                            onClick={fetchPilots}
                            className="bg-slate-800 hover:bg-slate-700 text-white px-5 py-3 rounded-lg font-semibold transition"
                        >

                            ↻ Refresh

                        </button>

                    </div>


                    {/* ==================================
                        LOADING
                    ================================== */}

                    {loading ? (

                        <div className="bg-white rounded-xl shadow p-10 text-center">

                            <p className="text-slate-500 text-lg">

                                Loading pilot records...

                            </p>

                        </div>

                    ) : pilots.length === 0 ? (

                        /* ==================================
                            NO DATA
                        ================================== */

                        <div className="bg-white rounded-xl shadow p-10 text-center">

                            <div className="text-5xl mb-4">

                                ✈️

                            </div>

                            <h3 className="text-xl font-bold text-slate-700">

                                No Pilots Registered

                            </h3>

                            <p className="text-slate-500 mt-2">

                                Add your first pilot using the
                                registration form above.

                            </p>

                        </div>

                    ) : (

                        /* ==================================
                            PILOT CARDS
                        ================================== */

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                            {pilots.map((pilot) => (

                                <div
                                    key={pilot._id}
                                    className="bg-white rounded-2xl shadow-md hover:shadow-xl transition overflow-hidden"
                                >

                                    {/* CARD HEADER */}

                                    <div className="bg-slate-800 text-white p-5">

                                        <div className="flex items-center justify-between">

                                            <div>

                                                <h3 className="text-xl font-bold">

                                                    {pilot.name}

                                                </h3>

                                                <p className="text-slate-300 text-sm mt-1">

                                                    {pilot.email}

                                                </p>

                                            </div>


                                            <div className="text-3xl">

                                                ✈️

                                            </div>

                                        </div>

                                    </div>


                                    {/* CARD BODY */}

                                    <div className="p-5 space-y-3">


                                        <div className="flex justify-between">

                                            <span className="text-slate-500">

                                                Program

                                            </span>

                                            <span className="font-semibold text-slate-800">

                                                {pilot.program}

                                            </span>

                                        </div>


                                        <div className="flex justify-between">

                                            <span className="text-slate-500">

                                                Aircraft

                                            </span>

                                            <span className="font-semibold text-slate-800">

                                                {pilot.preferredAircraft}

                                            </span>

                                        </div>


                                        <div className="flex justify-between">

                                            <span className="text-slate-500">

                                                Instructor

                                            </span>

                                            <span className="font-semibold text-slate-800">

                                                {pilot.instructor}

                                            </span>

                                        </div>


                                        <div className="flex justify-between">

                                            <span className="text-slate-500">

                                                Flight Hours

                                            </span>

                                            <span className="font-semibold text-slate-800">

                                                {pilot.flightHours}

                                            </span>

                                        </div>


                                        {/* PROGRESS */}

                                        <div className="pt-2">

                                            <div className="flex justify-between mb-2">

                                                <span className="text-slate-500">

                                                    Training Progress

                                                </span>

                                                <span className="font-bold text-blue-600">

                                                    {pilot.progress}%

                                                </span>

                                            </div>


                                            <div className="w-full bg-slate-200 rounded-full h-3">

                                                <div
                                                    className="bg-blue-600 h-3 rounded-full transition-all"
                                                    style={{
                                                        width: `${pilot.progress}%`
                                                    }}
                                                ></div>

                                            </div>

                                        </div>


                                        {/* STATUS */}

                                        <div className="pt-2">

                                            <span className="text-slate-500 mr-2">

                                                Status:

                                            </span>

                                            <span className="inline-block bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-semibold">

                                                {pilot.trainingStatus}

                                            </span>

                                        </div>


                                    </div>


                                    {/* CARD FOOTER */}

                                    <div className="border-t p-4 flex gap-3">

                                        <button
                                            onClick={() =>
                                                handleEdit(pilot)
                                            }
                                            className="flex-1 bg-amber-500 hover:bg-amber-600 text-white font-semibold py-2 rounded-lg transition"
                                        >

                                            Edit

                                        </button>


                                        <button
                                            onClick={() =>
                                                handleDelete(
                                                    pilot._id
                                                )
                                            }
                                            className="flex-1 bg-red-500 hover:bg-red-600 text-white font-semibold py-2 rounded-lg transition"
                                        >

                                            Delete

                                        </button>

                                    </div>

                                </div>

                            ))}

                        </div>

                    )}

                </section>

            </main>


            {/* ==================================
                FOOTER
            ================================== */}

            <footer className="bg-slate-900 text-slate-400 text-center py-6 mt-16">

                <p>

                    © 2026 SkyTrack Aviation Academy

                </p>

                <p className="text-sm mt-1">

                    Pilot Training & Progress Tracking System

                </p>

            </footer>

        </div>
    );
}

export default App;