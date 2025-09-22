function hitung(operator) {
  let angka1 = parseFloat(document.getElementById("angka1").value);
  let angka2 = parseFloat(document.getElementById("angka2").value);
  let hasil = 0;

  // Validasi input
  if (isNaN(angka1) || isNaN(angka2)) {
    document.getElementById("hasil").textContent = "Harap masukkan angka yang valid!";
    return;
  }

  switch (operator) {
    case "+":
      hasil = angka1 + angka2;
      break;
    case "-":
      hasil = angka1 - angka2;
      break;
    case "*":
      hasil = angka1 * angka2;
      break;
    case "/":
      hasil = angka2 !== 0 ? angka1 / angka2 : "Tidak bisa dibagi 0";
      break;
    default:
      hasil = "Operator tidak dikenal";
  }

  document.getElementById("hasil").textContent = hasil;
}
