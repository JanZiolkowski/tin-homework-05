const showInitialForm = (req, res) => {
    res.render('formpage',{title: 'Sing in to EpiDemical',errors : {}, credentials: {}});
};

const showForm = (req,res) => {
    //Validation Lambda expression using regexes:
    const validate_email = (email) => {
        return email.match(/^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/);
    };
    const validate_names = (name_variable) => {
        return name_variable.match(/^[A-Z][a-z]+$/);
    }; //Lambda expression for matching the fist name and surnames
    // this regex may be possible for polish /^[A-ZĄĆĘŁŃÓŚŻŹ][a-ząćęłńóśżź]+$/

    const validate_password = (potential_password) => {
        return potential_password.match(/^(?=(.*[A-Z]){2,})(?=(.*[a-z]){2,})(?=(.*\d){2,}).{5,}$/)
    }

    const {email,name,surname,type_of_user,initial_password,repeat_password} = req.body;
    // console.log (email,name,surname,type_of_user,initial_password,repeat_password)
    let errors = {}
    const credentials = {}
    if(!validate_email(email)){
        errors['email']="Please provide email in proper format!";
    }else{
        credentials['Email']=email;
        errors['email']=null;
    }

    if(!validate_names(name)){
        errors['name']="Please provide first name starting with capital letter!"
    }else{
        credentials['Name']=name;
        errors['name']=null;
    }

    if(!validate_names(surname)){
        errors['surname']="Please provide surname starting with capital letter!"
    }else{
        credentials['Surname']=surname;
        errors['surname']=null;
    }
    console.log(!type_of_user!=="nurse")
    if("nurse" !== type_of_user && "doctor" !== type_of_user){
        errors['type_of_user']="Please select Nurse or Doctor option!"
    }else{
        credentials['Type of user']=type_of_user.charAt(0).toUpperCase() + type_of_user.slice(1,); //Here I format my type of user for credentials
        errors['type_of_user']=null;
    }

    if(!validate_password(initial_password)) {
        errors['initial_password'] = "Please input password, which has at least two capital letters, small letters, digits and total of 8 characters."
    }else {
        errors['initial_password']=null;
        if (initial_password !== repeat_password) {
            errors['repeat_password'] = "Please repeat password properly, so it is the same one!"
        }else{
            credentials['Password'] = "Proper Password!";
            errors = {};
        }

    }
    console.log(errors)
    res.render('formpage',{title: 'Sing in to EpiDemical - retry form',errors,credentials})
};
module.exports = { showInitialForm : showInitialForm, showForm : showForm}




