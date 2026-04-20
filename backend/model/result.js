const mongoose = require('mongoose');

const resultSchema = new mongoose.Schema({
    quizId: { type: Number, unique: true },
    userId: { type: Number, unique: true },
    score: {type: Number,required: true},
});

const Result = mongoose.model('Result', resultSchemaSchema);

module.exports = Result;
