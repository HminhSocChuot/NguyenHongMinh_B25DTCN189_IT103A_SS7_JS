let list = [];
let n = Number(prompt("Nhập số cầu thủ:"));
for (let i = 0; i < n; i++) {
    let code = prompt("Nhập mã:");
    let role = prompt("Nhập vị trí:");
    list.push(code + " - " + role);
}
console.log("Danh sách cầu thủ:");
console.log(list);