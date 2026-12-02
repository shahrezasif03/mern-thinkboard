import mongoose from 'mongoose';

// 1- First Step: create a schema
// 2- Second Step: create a model based on the schema

const noteSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true
        },
        content: {
            type: String,
            required: true
        },
    }, 
    { timestamps: true}
);

const Note = mongoose.model('Note', noteSchema);

export default Note;