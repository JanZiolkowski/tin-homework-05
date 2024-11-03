const showForm = (req, res) => {
    res.render('formpage',{title: 'Form',errors : {}})
};

module.exports = { showForm : showForm}