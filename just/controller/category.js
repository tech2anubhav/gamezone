const Category = require('../models/category');

exports.create = async (req, res) => {
          try {
          if (!req.body) {
                    return res.status(400).send({
                              message: "please fill required field"
                    })
          }
       
                    const category = new Category({
                              category_name: req.body.category_name,
                              url: req.body.url
                    })
                    let categoryData = await category.save()
                    return res.status(200).send({
                              message: "Category added successfully",
                              data: categoryData
                    })
          } catch (err) {
                    return res.status(400).send({

                              message: err.message,
                              data: err
                    })
          }

}


// Retrieve and return all users from the database
exports.findAll = async (req, res) => {
          try {
                    let query = {}
                    if (req.query.keyword) {
                              query =
                                        { "category_name": { $regex: req.query.keyword, $options: 'i' } }
                    }

                    let CategoryUser = await Category.find(query)

                    return res.status(200).send({
                              message: "Category  Succesfully fetched",
                              data: CategoryUser
                    })
          } catch (err) {
                    return res.status(400).send({

                              message: err.message,
                              data: err
                    })
          }

}