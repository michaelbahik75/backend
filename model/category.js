import mongoose from 'mongoose'
import { Schema } from 'mongoose'
const categorySchema = new Schema({
    title: String,
});

const Category = mongoose.model('Category', categorySchema)
export default Category