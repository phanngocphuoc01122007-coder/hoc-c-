#include<iostream>
using namespace std;

int main(){
 // BTVN 3 — Ma trận: tổng theo hàng và theo cột (bắt buộc):
 // Đề bài: Viết chương trình (file baitap3.cpp) nhập ma trận m x n. In ra tổng của từng hàng và tổng của từng cột. Gợi ý: tổng theo cột cần đảo ngược thứ tự 2 vòng lặp — vòng ngoài chạy theo cột, vòng trong chạy theo hàng.
 int m, n, a[50][50];
    cout << "nhap m,n: ";
    cin >> m >> n;
    for (int i = 0; i < m; i++)
        for (int j = 0; j < n; j++)
            cin >> a[i][j];
        
    // tong theo hang

    for(int i = 0; i < m; i++) {
        int sum = 0;
        for (int j = 0; j < n; j++)
            sum += a[i][j];
        cout << "tong hang " << i << ": " << sum << endl;
    }
    // tong theo cot: vòng ngoài chạy cột, vòng trong chạy hàng

    for(int j = 0; j < n; j++){
        int sum = 0;
        for (int i = 0; i < m; i++)
            sum += a[i][j];
        cout << "tong cot " << j << ": " << sum << endl;
    }
    return 0;
}