const { IPO } = require('../models/ipo');
const path = require('path');
const fs = require('fs');

// Create a new IPO
exports.createIPO = async (req, res) => {
    try {
        const { companyName, sector, openDate, closeDate, priceRange, lotSize, issueSize, description, leadManagers, registrar, status } = req.body;
        const newIPO = await IPO.create({
            companyName,
            sector,
            openDate,
            closeDate,
            priceRange,
            lotSize,
            issueSize,
            description,
            leadManagers,
            registrar,
            status,
            rhpLink: req.file ? req.file.path : null
        });
        res.status(201).json({ message: 'IPO created successfully', ipo: newIPO });
    } catch (error) {
        res.status(500).json({ message: 'Error creating IPO', error: error.message });
    }
};

// Get all IPOs
exports.getAllIPOs = async (req, res) => {
    try {
        const ipos = await IPO.findAll();
        res.status(200).json(ipos);
    } catch (error) {
        res.status(500).json({ message: 'Error retrieving IPOs', error: error.message });
    }
};

// Get a single IPO by ID
exports.getIPOById = async (req, res) => {
    try {
        const ipo = await IPO.findByPk(req.params.id);
        if (!ipo) {
            return res.status(404).json({ message: 'IPO not found' });
        }
        res.status(200).json(ipo);
    } catch (error) {
        res.status(500).json({ message: 'Error retrieving IPO', error: error.message });
    }
};

// Update an IPO
exports.updateIPO = async (req, res) => {
    try {
        const ipo = await IPO.findByPk(req.params.id);
        if (!ipo) {
            return res.status(404).json({ message: 'IPO not found' });
        }

        const updatedIPO = await ipo.update({
            ...req.body,
            rhpLink: req.file ? req.file.path : ipo.rhpLink
        });
        res.status(200).json({ message: 'IPO updated successfully', ipo: updatedIPO });
    } catch (error) {
        res.status(500).json({ message: 'Error updating IPO', error: error.message });
    }
};

// Delete an IPO
exports.deleteIPO = async (req, res) => {
    try {
        const ipo = await IPO.findByPk(req.params.id);
        if (!ipo) {
            return res.status(404).json({ message: 'IPO not found' });
        }

        await ipo.destroy();
        res.status(200).json({ message: 'IPO deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting IPO', error: error.message });
    }
};