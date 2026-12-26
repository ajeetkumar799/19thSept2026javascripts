//=========================
// Example-I: if else-if
//=========================

let marks = 75

if(marks>=90)  //75>=90   1)75>90:false   OR  2)75=90: false -->false
{
    console.log("Grade A+")
}
else if(marks>=80)  // 75>=80 1) 75>80 :false  OR  2)75=80 :false -->false
{
    console.log("Grade A")
}
else if(marks>=70)   //75>=70  1) 75>70 : true  OR  2) 75=70 : false -->true
{
    console.log("Grade B") //Grade B
}
else if(marks>=50)
{
    console.log("Grade C")
}
else if(marks>=45)
{
    console.log("Grade D")
}
else
{
    console.log("Fail")
}