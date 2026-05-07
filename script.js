// Product တစ်ခုချင်းစီရဲ့ ရွေးချယ်မှုတွေကို Form ဆီ ပိုပေးမယ့် Function
function prepareOrder(pName, sizeId, colorName) {
    const selectedSize = document.getElementById(sizeId).value;
    const selectedColor = document.querySelector(`input[name="${colorName}"]:checked`).value;
    
    // Hidden field ထဲမှာ သိမ်းမယ်
    document.getElementById('selectedItem').value = ${pName} (Size: ${selectedSize}, Color: ${selectedColor});
    
    // Form ခေါင်းစဉ်ကို ပြောင်းမယ်
    document.getElementById('form-title').innerText = မှာယူရန်: ${pName} ✨;
    
    // Form ဆီကို Scroll ဆင်းသွားမယ်
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
}

// Form Submit လုပ်သည့်အခါ
document.getElementById('orderForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const item = document.getElementById('selectedItem').value;
    const name = document.getElementById('custName').value;
    const phone = document.getElementById('custPhone').value;
    const address = document.getElementById('custAddress').value;

    if(!item) {
        alert("ကျေးဇူးပြု၍ အင်္ကျီအမျိုးအစားကို အရင်ရွေးချယ်ပေးပါ။");
        return;
    }

    const message = `
        🎀 မှာယူမှုလက်ခံရရှိပါပြီ 🎀
        ပစ္စည်း: ${item}
        မှာသူ: ${name}
        ဖုန်း: ${phone}
        လိပ်စာ: ${address}
    `;

    alert(message);
    this.reset();
    document.getElementById('form-title').innerText = "မှာယူရန် အချက်အလက်ဖြည့်ပါ 📝";
});