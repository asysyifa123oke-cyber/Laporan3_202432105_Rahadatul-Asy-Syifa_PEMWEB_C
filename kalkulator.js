// Rahadatul Asy-Syifa - 202432105

window.onload = function () {

    alert(
        "Halo! Silakan masukkan nilai Tugas, UTS, dan UAS untuk menghitung nilai akhir."
    );

};

function hitungNilaiAkhir(tugas, uts, uas){

    return (
        (tugas * 0.30) +
        (uts * 0.30) +
        (uas * 0.40)
    );

}

function tentukanGrade(nilai){

    if(nilai >= 80){
        return "A";
    }
    else if(nilai >= 70){
        return "B";
    }
    else if(nilai >= 60){
        return "C";
    }
    else if(nilai >= 50){
        return "D";
    }
    else{
        return "E";
    }

}

function validasiInput(nilai,nama){

    if(nilai === ""){
        return nama + " wajib diisi";
    }

    if(isNaN(nilai)){
        return nama + " harus berupa angka";
    }

    if(nilai < 0 || nilai > 100){
        return nama + " harus berada pada rentang 0-100";
    }

    return null;
}

document
.getElementById("btnHitung")
.addEventListener("click",function(){

    let tugas =
    document.getElementById("tugas").value;

    let uts =
    document.getElementById("uts").value;

    let uas =
    document.getElementById("uas").value;

    console.log("Nilai Tugas :", tugas);
    console.log("Nilai UTS :", uts);
    console.log("Nilai UAS :", uas);

    let error =
        validasiInput(tugas,"Nilai Tugas") ||
        validasiInput(uts,"Nilai UTS") ||
        validasiInput(uas,"Nilai UAS");

    const errorBox =
    document.getElementById("errorBox");

    if(error){

        errorBox.innerHTML = error;

        document.getElementById(
            "hasilBox"
        ).style.display = "none";

        return;
    }

    errorBox.innerHTML = "";

    tugas = Number(tugas);
    uts = Number(uts);
    uas = Number(uas);

    let nilaiAkhir =
    hitungNilaiAkhir(
        tugas,
        uts,
        uas
    );

    let grade =
    tentukanGrade(nilaiAkhir);

    console.log(
        "Nilai Akhir :",
        nilaiAkhir
    );

    console.log(
        "Grade :",
        grade
    );

    document
    .getElementById("nilaiAkhir")
    .innerHTML =
    nilaiAkhir.toFixed(2);

    let gradeSpan =
    document.getElementById(
        "grade"
    );

    gradeSpan.innerHTML = grade;

    gradeSpan.className =
    "grade-" + grade;

    document
    .getElementById("hasilBox")
    .style.display = "block";

});