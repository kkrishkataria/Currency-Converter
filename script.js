
const BASE_URL =
    "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@2024-03-06/v1/currencies";
let selects = document.querySelectorAll(".drop select");
let amt=document.querySelector(".amt input")
const btn=document.querySelector("button")
const fromcurr=document.querySelector(".from select")
const tocurr=document.querySelector(".to select")
const msg=document.querySelector(".msg")
selects.forEach(select => {
    for (const key in countryList) {
        let option = document.createElement("option");
        option.text = key;
        option.value = key;
        if (select.name == "from" && key == "USD") {
            option.selected = true;

        }
        else if (select.name == "to" && key == "INR") {
            option.selected = true;

        }
        select.append(option);
    }
    select.addEventListener("click", (evt) => {
        updateFlag(evt.target);

    })
});
const updateFlag=(elem)=>{
    let code=elem.value;
    let cont_code=countryList[code];
    let new_src=`https://flagsapi.com/${cont_code}/flat/64.png`
    let img=elem.parentElement.querySelector("img");
    img.src=new_src
}
btn.addEventListener("click",async ()=>{
    let amt_val=amt.value;
    // console.log(amt_val)
    if(amt_val<=0||amt_val=="") {
        document.querySelector(".msg").innerHTML="Enter a valid amount"
        amt_val=1;
        amt.value="1"}
        // console.log(fromcurr.value,tocurr.value)
        let url=`${BASE_URL}/${fromcurr.value.toLowerCase()}.json`
        let response=await fetch(url);
        let data=await response.json();
        // console.log("From:", fromcurr.value);
        // console.log("To:", tocurr.value);
        let rateobj=data[fromcurr.value.toLowerCase()]
        let rate=rateobj[tocurr.value.toLowerCase()]
        let final_amt=amt_val*rate;
        msg.innerText=`${amt_val} ${fromcurr.value}=${final_amt} ${tocurr.value}`

    })