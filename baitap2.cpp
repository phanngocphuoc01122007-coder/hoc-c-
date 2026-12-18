#include <iostream>
#include <algorithm>
using namespace std;

int main(){
// BTVN 2 — Tìm phần tử lớn thứ hai trong mảng (bắt buộc):
// Đề bài: Viết chương trình (file baitap2.cpp) nhập n số nguyên vào 1 mảng và tìm giá trị lớn THỨ HAI. Làm theo 2 cách: cách 1 sắp xếp giảm dần rồi lấy phần tử chỉ số 1; cách 2 chỉ duyệt 1 lần với 2 biến max1 và max2. Lưu ý xử lý trường hợp mảng có nhiều giá trị bằng nhau.

int n, a[100], b[100];
    cout << "nhap n: ";
    cin >> n;

    for(int i = 0; i < n; i++){
        cin >> a[i];
        b[i] = a[i];        // giữ bản sao cho cách 2
    }
    // cách 1: xắp sếp giảm dần
    sort(a, a + n, greater <int>());
    int idx = -1;
    for(int i = 1; i < n; i++){
        if(a[i] != a[0]){   // bỏ qua các giá trị trùng với max
            idx = i;
            break;
        }
    }
    if(idx == -1) cout << "cach 1: ko co phan tu lon thu 2 \n";
    else cout << "Cach 1: " << a[idx] << "\n";

    // cách 2: duyệt 1 lần với max1, max2
    int max1 = b[0], max2 = 0;
    bool comax2 = false;        // đã có thực sự max2 hay chưa
    for(int i = 1; i < n; i++){
        if(b[i] > max1){
            max2 = max1; // max cũ tuột xuống làm max2
            max1 = b[i];
            comax2 = true;
        }
        else if(b[i] < max1 && (!comax2 || b[i] > max2)){
            max2 = b[i];
            comax2 = true;
        }
        // b[i] = max1 bỏ qua
    }
    if(!comax2) cout << "cach 2: ko co phan tu lon thu 2\n";
    else cout << "cach 2: " << max2 << "\n";

    return 0;
}

