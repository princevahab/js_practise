// invoice-generator.js

function generator() {
    // Collect values
    const name = document.getElementById("a1").value;
    const surname = document.getElementById("a2").value;
    const email = document.getElementById("a3").value;
    const address = document.getElementById("a4").value;
    const invoiceNumber = document.getElementById("a5").value;
    const productName = document.getElementById("a6").value;
    const productType = document.getElementById("a7").value;
    const sGst = document.getElementById("a8").value;
    const cGst = document.getElementById("a9").value;
    const total = document.getElementById("a10").value;

    // Initialize jsPDF
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    // Add text to the PDF
    doc.setFont("helvetica", "bold");
    doc.setFontSize(16);
    doc.text("Invoice", 90, 20);

    doc.setFontSize(12);
    doc.setFont("helvetica", "normal");

    doc.text(`Name: ${name}`, 20, 40);
    doc.text(`Surname: ${surname}`, 20, 50);
    doc.text(`Email: ${email}`, 20, 60);
    doc.text(`Address: ${address}`, 20, 70);
    doc.text(`Invoice Number: ${invoiceNumber}`, 20, 80);
    doc.text(`Product Name: ${productName}`, 20, 90);
    doc.text(`Product Type: ${productType}`, 20, 100);
    doc.text(`S GST: ${sGst}`, 20, 110);
    doc.text(`C GST: ${cGst}`, 20, 120);
    doc.text(`Total: ${total}`, 20, 130);

    // Save the PDF
    doc.save(`invoice.pdf`);
}
