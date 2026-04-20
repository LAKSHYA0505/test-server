const Quiz = require('../model/quiz');
const Question = require('../model/question');

exports.createQuiz = async (req, res) => {
    try {
        const { title, description } = req.body;
        const quizId = Date.now(); // Simple unique ID
        const newQuiz = new Quiz({ quizId, title, description });
        await newQuiz.save();
        res.status(201).json(newQuiz);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.addQuestionsToQuiz = async (req, res) => {
    try {
        const quizId = parseInt(req.params.id);
        const questions = req.body.questions; // Array of { questionId, text, options, correctAnswer }
        const quiz = await Quiz.findOne({ quizId });
        if (!quiz) {
            return res.status(404).json({ error: 'Quiz not found' });
        }
        const questionDocs = questions.map(q => ({
            quizId,
            questionId: q.questionId,
            text: q.text,
            options: q.options,
            correctAnswer: q.correctAnswer
        }));
        await Question.insertMany(questionDocs);
        res.status(201).json({ message: 'Questions added successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getAllQuizzes = async (req, res) => {
    try {
        const quizzes = await Quiz.find();
        res.json(quizzes);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getQuizByID = async (req, res) => {
    try {
        const quizId = parseInt(req.params.id);
        const quiz = await Quiz.findOne({ quizId });
        if (!quiz) {
            return res.status(404).json({ error: 'Quiz not found' });
        }
        const questions = await Question.find({ quizId });
        res.json({ quiz, questions });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};