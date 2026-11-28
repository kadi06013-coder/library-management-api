
const Book = require('../Models/Book');

const createBook = async (req, res) => {
    try {
        const book = await Book.create({
            ...req.body,
            createdBy: req.user.id
        });

        res.status(201).json(book);

    } catch (error) {

        if (error.code === 11000) {
            return res.status(409).json({
                message: 'ISBN already exists'
            });
        }

        res.status(400).json({
            message: error.message
        });
    }
};


const getBooks = async (req, res) => {
    try {
        const books = await Book.find();

        res.status(200).json(books);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


const getBookById = async (req, res) => {
    try {
        const book = await Book.findById(req.params.id);

        if (!book) {
            return res.status(404).json({
                message: 'Book not found'
            });
        }

        res.status(200).json(book);

    } catch (error) {
        res.status(400).json({
            message: 'Invalid book ID'
        });
    }
};


const updateBook = async (req, res) => {
    try {
        const allowedFields = [
            'title', 'author', 'genre', 'isbn',
            'publicationYear', 'availableCopies'
        ];

        const updates = {};
        for (const field of allowedFields) {
            if (req.body?.[field] !== undefined) {
                updates[field] = req.body[field];
            }
        }

        const book = await Book.findByIdAndUpdate(
            req.params.id,
            updates,
            { new: true, runValidators: true }
        );

        if (!book) {
            return res.status(404).json({ message: 'Book not found' });
        }

        res.status(200).json(book);

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({ message: 'ISBN already exists' });
        }
        res.status(400).json({ message: error.message });
    }
};


const deleteBook = async (req, res) => {
    try {
        const book = await Book.findByIdAndDelete(req.params.id);

        if (!book) {
            return res.status(404).json({
                message: 'Book not found'
            });
        }

        res.status(200).json({
            message: 'Book deleted successfully'
        });

    } catch (error) {
        res.status(400).json({
            message: 'Invalid book ID'
        });
    }
};


module.exports = {
    createBook,
    getBooks,
    getBookById,
    updateBook,
    deleteBook
};
