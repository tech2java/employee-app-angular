import { NgForm ,FormGroup,FormControl,Validators, FormBuilder } from "@angular/forms";

export class Employee {

    EmployeeName: string="";
    EmployeeCode: string="";
    EmployeeAddress: string="";
    formCustomerGroup: FormGroup ;

    constructor(){
        var _builder=new FormBuilder();
        this.formCustomerGroup=_builder.group({});

        this.formCustomerGroup.addControl("EmployeeName",new FormControl(this.EmployeeName,Validators.required));
       
        var valicationCollection=[];
            valicationCollection.push(Validators.required);
            valicationCollection.push(Validators.pattern("^[0-9]{4,4}$"));
       
        this.formCustomerGroup.addControl("EmployeeCode",new FormControl(this.EmployeeCode,Validators.compose(valicationCollection)));
        this.formCustomerGroup.addControl("EmployeeAddress",new FormControl(this.EmployeeAddress,Validators.required));

}
}