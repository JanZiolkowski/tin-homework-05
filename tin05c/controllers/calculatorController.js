
const showForm = (req,res)=>{
    res.render('calculator',{result : {}});
}

const afterSending = (req,res)=> {
    const {param1, param2, operand} = req.body;
    const errors = {};

    let flag = true;
    if (!operand.match(/[+\-*/]/)) {
        errors["operand_error"]='No such operand is supported: '+operand;
        flag=false;

    }
    if(isNaN(param1) || isNaN(param2)){
        errors["number_error"]="One of parameters is not a number!";
        flag=false;
    }
    if( operand.match(/\//) && param2 == 0 ){
        errors["division_by_zero"]="Cannot divide by zero!"
        flag=false;
    }
    if(!flag){
        res.render('calculatorerror', {errors});
    }else{
        const result = {};
        result["operation_string"]= "Final equation\t" +param1 + operand + param2 + " = "
        switch (operand){
            case "+":
                result["result"]=new Number(param1)+new Number(param2);
                break;
            case "*":
                result["result"]=new Number(param1)*new Number(param2);
                break;
            case "-":
                result["result"]=new Number(param1)-new Number(param2);
                break;
            case "/":
                result["result"]=new Number(param1)/new Number(param2);
                break;
        }
        res.render('calculator',{result});
    }

}

module.exports={showForm:showForm,afterSending:afterSending}