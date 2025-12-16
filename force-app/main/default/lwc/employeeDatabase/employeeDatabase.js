import { LightningElement } from 'lwc';

export default class EmployeeDatabase extends LightningElement {
    empDataList=[
        {
            "empNum" : "1001",
            "empName" : "Keshav",
            "empDesg" : "Developer"
        },
        {
            "empNum" : "1002",
            "empName" : "Tripti",
            "empDesg" : "Analyst"
        },
        {
            "empNum" : "1003",
            "empName" : "Nikitha",
            "empDesg" : "Sr Analyst"
        },
        {
            "empNum" : "1004",
            "empName" : "Sudarshan",
            "empDesg" : "Specialist"
        }
    ];

}