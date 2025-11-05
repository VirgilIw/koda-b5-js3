let kembali = 28000;
console.log("Kembali", kembali);

let pecahan = [50000, 10000, 5000, 2000, 1000];

for (let i = 0; i < pecahan.length; i++) {
  let lembar = 0;

  // for loop untuk menghitung jumlah lembar
  for (let j = kembali; j >= pecahan[i]; j = j - pecahan[i]) {
    lembar = lembar + 1;
    kembali = kembali - pecahan[i];
  }

  if (lembar > 0) {
    console.log(pecahan[i] + " = " + lembar + " lembar");
  }
}
