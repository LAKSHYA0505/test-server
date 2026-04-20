const express = require('express');
const router = express.Router();
const quizController = require('../controllers/quiz');

// Create Quiz
router.post('/', quizController.createQuiz);

// Add Questions to Quiz
router.post('/:id/questions', quizController.addQuestionsToQuiz);

// Get All Quizzes
router.get('/', quizController.getAllQuizzes);

// Get Quiz by ID
router.get('/:id', quizController.getQuizByID);

module.exports = router;