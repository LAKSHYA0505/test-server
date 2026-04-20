const mongoose = require('mongoose');

const quizSchema = new mongoose.Schema({
    quizId: { type: Number, unique: true },
    title: { type: String, required: true },
    description: String,
    
});

const Quiz = mongoose.model('Quiz', quizSchema);

module.exports = Quiz;
