const mongoose = require('mongoose')
const questionSchema = new mongoose.Schema({
    quizId: { type: Number, required: true },
    questionId: { type: Number, required: true },
    text: { type: String, required: true },
    options: {type: Array, required: true},
    correctAnswer: {type: String, required: true}
})
const Question = mongoose.model('Question', questionSchema);

module.exports = Question;