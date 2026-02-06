import Category from "../model/category.js"

export const getById = async(req, res) => {
    try {
        const category = await Category.findById(req.param.id)
        res.json(category)
    } catch (error) {
        console.log(error)
    }
}
export const updateCategory = async(req, res) => {
    try {
        const category = await Category.findByIdAndUpdate(req.param.id)
        res.json(category)
    } catch (error) {
        console.log(error)
    }
}

export const getAllCategory = async(req,res)=>{
    try {
        const all = Category.find()
        res.json(all)
    } catch (error) {
        console.log(error)
    }
}

