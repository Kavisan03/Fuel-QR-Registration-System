const Vehicle = require('../models/Vehicle');

// 1. Register a Vehicle
exports.registerVehicle = async (req, res) => {
    try {
        const vehicle = await Vehicle.create(req.body);
        res.status(201).json({ success: true, data: vehicle });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

// 2. Show All Registered Vehicles
exports.getAllVehicles = async (req, res) => {
    try {
        const vehicles = await Vehicle.find();
        res.status(200).json({ success: true, count: vehicles.length, data: vehicles });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// 3. Find Vehicle by Registration Number
exports.getVehicleByRegNo = async (req, res) => {
    try {
        const vehicle = await Vehicle.findOne({ RegNo: req.params.regNo });
        if (!vehicle) return res.status(404).json({ success: false, message: 'Vehicle not found' });
        res.status(200).json({ success: true, data: vehicle });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// 4. Find Vehicles by Owner First Name
exports.getVehiclesByFirstName = async (req, res) => {
    try {
        const vehicles = await Vehicle.find({ FirstName: new RegExp(req.params.firstName, 'i') });
        res.status(200).json({ success: true, data: vehicles });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// 5. Find Vehicles by Owner Last Name
exports.getVehiclesByLastName = async (req, res) => {
    try {
        const vehicles = await Vehicle.find({ LastName: new RegExp(req.params.lastName, 'i') });
        res.status(200).json({ success: true, data: vehicles });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// 6. Find Vehicles by Owner Email
exports.getVehiclesByEmail = async (req, res) => {
    try {
        const vehicles = await Vehicle.find({ Email: req.params.email });
        res.status(200).json({ success: true, data: vehicles });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// 7. Find Vehicles by Nearest Fuel Station
exports.getVehiclesByStation = async (req, res) => {
    try {
        const vehicles = await Vehicle.find({ NearestStation: new RegExp(req.params.station, 'i') });
        res.status(200).json({ success: true, data: vehicles });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// 8. Find Vehicles by Fuel Type
exports.getVehiclesByFuelType = async (req, res) => {
    try {
        const vehicles = await Vehicle.find({ FuelType: req.params.fuelType });
        res.status(200).json({ success: true, data: vehicles });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// 9. Find Vehicles by Owner NIC
exports.getVehiclesByNIC = async (req, res) => {
    try {
        const vehicles = await Vehicle.find({ OwnerNIC: req.params.nic });
        res.status(200).json({ success: true, data: vehicles });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// 10. Update Vehicle by Registration Number
exports.updateVehicleByRegNo = async (req, res) => {
    try {
        const vehicle = await Vehicle.findOneAndUpdate(
            { RegNo: req.params.regNo },
            req.body,
            { new: true, runValidators: true }
        );
        if (!vehicle) return res.status(404).json({ success: false, message: 'Vehicle not found' });
        res.status(200).json({ success: true, data: vehicle });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

// 11. Update Vehicle by Owner First Name
exports.updateVehicleByFirstName = async (req, res) => {
    try {
        const result = await Vehicle.updateMany(
            { FirstName: req.params.firstName },
            req.body,
            { runValidators: true }
        );
        res.status(200).json({ success: true, message: `${result.modifiedCount} vehicles updated` });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

// 12. Delete Vehicle by Registration Number
exports.deleteVehicleByRegNo = async (req, res) => {
    try {
        const vehicle = await Vehicle.findOneAndDelete({ RegNo: req.params.regNo });
        if (!vehicle) return res.status(404).json({ success: false, message: 'Vehicle not found' });
        res.status(200).json({ success: true, message: 'Vehicle deleted successfully' });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
