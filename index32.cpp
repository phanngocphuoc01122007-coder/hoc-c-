#include <iostream>
using namespace std;

// Viết 2 hàm cùng tính bình phương của 1 số: hàm inBinhPhuong chỉ in kết quả
// ra màn hình, hàm tinhBinhPhuong trả về kết quả bằng return. Dùng kết quả
// của tinhBinhPhuong để cộng thêm 10 rồi in ra; thử làm tương tự với
// inBinhPhuong để thấy vì sao không làm được.

void inBinhPhuong(int x){
    cout << "Binh phuong: " << x * x << endl;
}

int tinhBinhPhuong(int x){
    return x * x;
}

int main(){
    // cách 1: hàm dùng return
    int kq = tinhBinhPhuong(5);
    cout << "25 + 10 = " << kq + 10 << endl;

    // cách 2: hàm dùng void
    inBinhPhuong(5);

    return 0;
}