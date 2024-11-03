exports.showAddUserForm = (req, res) => {
    res.render('userForm',{title: 'Add new user',errors:{}})
};


exports.addUser = (req,res) => {
    console.log("/tutorial/addUser");
    const {firstName, lastName} = req.body //You can reconstruct many objects from the request!
    //const firstName = req.body.firstName alternative
    console.log(`firstName" ${firstName}`);
    const errors = {
        firstName: "The field is required"
    }
    res.render('userForm',{title:"Add new user",errors}); // We need to pass object which contains all parameters
}