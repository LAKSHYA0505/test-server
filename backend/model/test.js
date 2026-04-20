const mongoose = require('mongoose');

const testSchema = new mongoose.Schema({
    testId: { type: Number, unique: true },
    title: { type: String, required: true },
    description: String,
    
});

const Test = mongoose.model('Test', testSchema);

module.exports = Test;
