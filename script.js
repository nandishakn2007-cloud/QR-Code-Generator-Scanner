
// QR CODE GENERATOR
function generateQR() {

    let text = document.getElementById("qrText").value;
    let qrBox = document.getElementById("qrcode");

    if (text.trim() === "") {
        alert("Please enter text or URL");
        return;
    }

    qrBox.innerHTML = "";

    new QRCode(qrBox, {
        text: text,
        width: 200,
        height: 200,
        correctLevel: QRCode.CorrectLevel.H
    });
}


// QR CODE SCANNER
function onScanSuccess(decodedText) {

    document.getElementById("result").innerText =
        "Scanned Result: " + decodedText;

    console.log(decodedText);
}


// START SCANNER
function startScanner() {

    const scanner = new Html5QrcodeScanner(
        "reader",
        {
            fps: 10,
            qrbox: 250
        }
    );

    scanner.render(onScanSuccess);
}

// Start scanner automatically
startScanner();
