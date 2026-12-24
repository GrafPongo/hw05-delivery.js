// delivery.js - შეკვეთის მიტანის საფასურისა და ჯამური ღირებულების გამომთვლელი პროგრამა.
// Rules:
// 1. საბაზისო მიტანის საფასურია 5 ლარი.
// 2. თუ მანძილი აღემატება 5 კმ-ს, თითოეულ დამატებით კილომეტრზე ემატება 1.5 ლარი.
// 3. თუ მომხმარებელი არის კლუბის წევრი (isMember === true) ან შეკვეთა 100 ლარი ან მეტია, მიტანა უფასოა (0 ლარი).
// data
const orderTotal = 12;
const distanceKm = 12;
const isMember = false;
// calculate
const baseFee = 5;
const extraKmRate = 1.5;
let extraDistance = 0;
if (distanceKm > 5){
    extraDistance = distanceKm - 5;

}
let calculateFee = baseFee + (extraDistance + extraKmRate);
let finalDeliveryFee = 0;
let deliveryStatus = "";
// decision
if (isMember || orderTotal >= 100){
    finalDeliveryFee = 0;
    deliveryStatus = "free delivery(for membership or product which costs more than 99$)"
} else {
    finalDeliveryFee = calculateFee;
    deliveryStatus = "Standart tarif"
}
const grandTotal = orderTotal + finalDeliveryFee;
// result
console.log("--- შეკვეთის დეტალები ---")
console.log(`შეკვეთის თანხა: ${orderTotal} ₾
მანძილი: ${distanceKm} კმ
წევრის სტატუსი: ${isMember ? "წევრი" : "არაწევრი"}
სტატუსი: ${deliveryStatus}
მიტანის საფასური: ${finalDeliveryFee} ₾
სულ გადასახდელი: ${grandTotal} ₾`);
