
// Generate QR Code
function generateQR() {

    let text = document.getElementById("qrText").value;

    if (text.trim() === "") {
        alert("Please enter text or URL");
        return;
    }

    let qrBox = document.getElementById("qrcode");

    qrBox.innerHTML = "";

    new QRCode(qrBox, {
        text: text,
        width: 200,
        height: 200,
        colorDark: "#000000",
        colorLight: "#ffffff",
        correctLevel: QRCode.CorrectLevel.H
    });
}
