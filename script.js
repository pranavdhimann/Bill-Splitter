const billAmountInput=document.querySelector('#bill-amount')
const numberOfPeopleInput=document.querySelector('.number-of-people')
const customTipInput=document.querySelector('.custom-tip')
const generateBillButton=document.querySelector('.generate-bill-btn')
const tipAmountOutput=document.querySelector('.tip-amount span')
const eachPersonBillOutput=document.querySelector('.each-person-bill span')
const totalPersonBillOutput=document.querySelector('.total span')
const tipsContainer=document.querySelector('.tip-container')
const resetBtn=document.querySelector('.reset-btn')

let tipPercentage=0;


generateBillButton.addEventListener('click',()=>{
    const billAmount=parseInt(billAmountInput.value)
    // const customTip=parseInt(customTipInput.value)
    const numberOfPeople=parseInt(numberOfPeopleInput.value)

    const tipAmount=billAmount*(tipPercentage/100)

    const totalBill=billAmount+tipAmount;

    const eachPersonBill= totalBill/numberOfPeople

    
    tipAmountOutput.innerText=`₹${tipAmount}`;
    totalPersonBillOutput.innerText=`₹${billAmount}`;
    eachPersonBillOutput.innerText=`₹${eachPersonBill}`;

    resetBtn.disabled=false;
})

tipsContainer.addEventListener('click',(e)=>{  //event deligation jab ham haar click kar rahe hai to tipsContainer target hora hai or jab andar to uska child to jab ham andar karenge to value different aayegi 1hr 17min
    if(tipsContainer.classList.contains('disabled')) return
    if(e.target!==tipsContainer)
    {
        [...tipsContainer.children].forEach((tips)=>tips.classList.remove('selected'))
        e.target.classList.add('selected')
        tipPercentage=parseInt(e.target.innerText);
        customTipInput.value=""
         if(numberOfPeopleInput.value&& tipPercentage){
            generateBillButton.disabled=false;
        }
        else{
            generateBillButton.disabled=true
        }
    }
})

customTipInput.addEventListener('input',(e)=>{
    tipPercentage=parseInt(customTipInput.value);
    [...tipsContainer.children].forEach((tips)=>tips.classList.remove('selected'))
  if(numberOfPeopleInput.value&&tipPercentage){
            generateBillButton.disabled=false;
        }
        else{
            generateBillButton.disabled=true
        }

})

resetBtn.addEventListener('click',()=>{
    tipPercentage=0
   customTipInput.value=""
   numberOfPeopleInput.value=""
   billAmountInput.value=""
   tipAmountOutput.innerText="";
    totalPersonBillOutput.innerText="";
    eachPersonBillOutput.innerText="";
    [...tipsContainer.children].forEach((tips)=>tips.classList.remove('selected'))
  
    resetBtn.disabled=true;
    generateBillButton.disabled=true
})

billAmountInput.addEventListener('input',()=>{
    if(billAmountInput.value){
        customTipInput.disabled=false
        numberOfPeopleInput.disabled=false
        tipsContainer.classList.remove('disabled')
       
    }else{
          customTipInput.disabled=true
        numberOfPeopleInput.disabled=true
        tipsContainer.classList.add('disabled')

    }
})

numberOfPeopleInput.addEventListener('input',()=>{
    if(numberOfPeopleInput.value&&tipPercentage){
            generateBillButton.disabled=false;
        }
        else{
            generateBillButton.disabled=true
        }
})