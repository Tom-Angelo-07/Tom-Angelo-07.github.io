let limit = 20000;
let isPaying = false;

function calculateInstallment() {
  const price = parseFloat(document.getElementById("price").value);
  const months = parseInt(document.getElementById("months").value);
  const interestRate = parseFloat(document.getElementById("interestRate").value) || 0;
  const paymentType = document.getElementById("paymentType").value;

  if (isPaying) {
    document.getElementById("result").innerHTML = `
      <p style="color:red;">❌ คุณมีสินค้าที่กำลังผ่อนอยู่ กรุณาผ่อนให้หมดก่อนถึงจะซื้อใหม่ได้</p>
    `;
    return;
  }

  if (isNaN(price) || isNaN(months) || months < 1 || months > 5) {
    alert("กรุณากรอกข้อมูลให้ครบ และจำนวนเดือนต้องไม่เกิน 5");
    return;
  }

  if (price > limit) {
    document.getElementById("result").innerHTML = `
      <p style="color:red;">❌ วงเงินของคุณไม่พอ กรุณาเช็ควงเงินของคุณในระบบ</p>
    `;
    return;
  }

  // แสดง popup กำลังคำนวณ
  showPopup("popup-loading");

  setTimeout(() => {
    closePopup("popup-loading");

    // คำนวณดอกเบี้ยรวม
    const totalInterest = (price * (interestRate / 100)) * months;
    const total = price + totalInterest;

    // ค่างวดรายเดือน
    const monthlyPay = total / months;

    // จำนวนวันทำการ (จันทร์-ศุกร์)
    const workingDays = months * 22;
    const dailyPay = total / workingDays;

    // สร้างข้อความ Popup แสดงผล
    let popupText = `ดอกเบี้ยรวมทั้งหมด: <b>${totalInterest.toFixed(2)}</b> บาท<br>`;
    if (paymentType === "monthly") {
      popupText += `ค่างวดต่อเดือน: <b>${monthlyPay.toFixed(2)}</b> บาท`;
    } else {
      popupText += `ค่างวดต่อวัน: <b>${dailyPay.toFixed(2)}</b> บาท`;
    }

    document.getElementById("calc-result").innerHTML = popupText;
    showPopup("popup-result");

    // อัปเดตสถานะ
    isPaying = true;
    limit -= price;

  }, 2000);
}

function resetCalculation() {
  document.getElementById("price").value = "";
  document.getElementById("months").value = "";
  document.getElementById("interestRate").value = "";
  document.getElementById("paymentType").value = "monthly";
  document.getElementById("result").innerHTML = "";
}

// ปุ่มเช็ควงเงิน
function checkLimit() {
  document.getElementById("limit-text").innerHTML = `
    วงเงินคงเหลือของคุณ: <b>${limit.toLocaleString()}</b> บาท
  `;
  showPopup("popup-limit");
}

// ปุ่มผ่อนหมดแล้ว (Popup)
function finishPayment() {
  if (!isPaying) {
    document.getElementById("limit-text").innerHTML = `
      ℹ️ คุณยังไม่มีสินค้าที่กำลังผ่อน
    `;
  } else {
    isPaying = false;
    document.getElementById("limit-text").innerHTML = `
      ✅ ผ่อนครบแล้ว วงเงินคงเหลือ: <b>${limit.toLocaleString()}</b> บาท
    `;
  }
  showPopup("popup-limit");
}

// ปุ่มรีเซ็ตวงเงิน (Popup)
function resetLimit() {
  limit = 20000;
  document.getElementById("limit-text").innerHTML = `
    ✅ รีเซ็ตวงเงินเรียบร้อย วงเงินปัจจุบัน: <b>${limit.toLocaleString()}</b> บาท
  `;
  showPopup("popup-limit");
}

// ฟังก์ชันเปิดป็อปอัพ
function showPopup(id) {
  document.getElementById(id).style.display = "flex";
}

// ฟังก์ชันปิดป็อปอัพ
function closePopup(id) {
  document.getElementById(id).style.display = "none";
}



