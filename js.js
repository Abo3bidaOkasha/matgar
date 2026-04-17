// وظيفة عند الضغط على زر الشراء
function addToCart(itemName) {
    alert("رائع! تمت إضافة " + itemName + " إلى سلة مشترياتك بنجاح.");
}

// وظيفة التحقق من البيانات (النموذج)
function validateForm() {
    var name = document.getElementById("userName").value;
    var feedback = document.getElementById("feedback");

    if (name === "") {
        feedback.style.color = "red";
        feedback.innerHTML = "فضلاً، ادخل اسمك لإتمام الطلب.";
    } else {
        feedback.style.color = "green";
        feedback.innerHTML = "شكراً لك يا " + name + "، تم استلام طلبك!";
        console.log("تم إرسال طلب لمنتج: " + document.getElementById("productType").value);
    }
}

// رسالة ترحيبية عند فتح الموقع
window.onload = function() {
    console.log("الموقع جاهز للعمل");
};