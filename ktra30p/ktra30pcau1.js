let studentsName = "Quý, Nam, Lan, Hùng, Nam";
let studentsArray = studentsName.split(", ");
console.log("Mảng sau khi chuyển từ chuỗi sang mảng:");

console.log(studentsArray);

let studentsReverse = studentsArray.reverse();
console.log("Mảng sau khi đảo ngược:");

console.log(studentsReverse);

if (studentsArray.indexOf("Lan") === -1) {
    console.log("Tên Lan không tồn tại trong mảng");

} else {
    console.log("Tên Lan tồn tại trong mảng");

}
let index = studentsArray.indexOf("Nam");
console.log(`vị trí (index) đầu tiên của tên "Nam" trong mảng sau khi đảo ngược: ${index}`);
