
const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({

    title: {
        type: String,
        required: true,
        trim: true
    },

    author: {
        type: String,
        required: true,
        trim: true
    },

    genre: {
        type: String,
        required: true
    },

    isbn: {
        type: String,
        required: true,
        unique: true
    },

    publicationYear: {
        type: Number
    },

    availableCopies: {
        type: Number,
        required: true,
        min: 0,
        default: 0
    },

    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    }

}, { timestamps: true });

module.exports = mongoose.model('Book', bookSchema);
