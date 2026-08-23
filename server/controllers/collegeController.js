const College = require("../models/College");

const getColleges = async (req, res) => {
    try {
        const colleges = await College.find();
        res.status(200).json(colleges);
    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch colleges",
            error: error.message
        });
    }
};

module.exports = {
    getColleges
};