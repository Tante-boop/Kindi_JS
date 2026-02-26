let GrossIncome=12000;

if (GrossIncome<6000){
    console.log("MonthlyContribution=150.00")}
else if (GrossIncome>=6000 && GrossIncome<=7999){
    console.log("MonthlyContribution=300.00")}
else if (GrossIncome>=8000 && GrossIncome<=11999){
    console.log("MonthlyContribution=400.00")}
else if (GrossIncome>=12000 && GrossIncome<=14999){
    console.log("MonthlyContribution=500.00")}
else if (GrossIncome>=15000 && GrossIncome<=19999){
    console.log("MonthlyContribution=600.00")}
else if (GrossIncome>=20000 && GrossIncome<=24999){
    console.log("MonthlyContribution=750.00")}
else if (GrossIncome>=25000 && GrossIncome<=29999){
    console.log("MonthlyContribution=850.00")}
else if (GrossIncome>=30000 && GrossIncome<=49999){
    console.log("MonthlyContribution=1000.00")}
else if (GrossIncome>=50000 && GrossIncome<=99999){
    console.log("MonthlyContribution=1500.00")}
else {
    console.log("MonthlyContribution=2000.00")}