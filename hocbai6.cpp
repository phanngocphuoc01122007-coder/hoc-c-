#include <iostream>
using namespace std;

int main(){
    int m, n;
    int a[100][100];

    cout <<"nhap m va n: ";
    cin >> m >> n;

    cout <<"nhap cac phan tu:" << endl;
    for(int i = 0; i < m; i++){
        for (int j = 0; j < n; j++){
            cin >> a[i][j];
        }

    }
    int tongcheo = 0;
    int tong = 0;
    for(int i = 0; i < m; i++){
        for(int j = 0; j < n; j++){
            tong += a[i][j];
            if(i == j){
                tongcheo += a[i][j];
            }

        }
    }
    cout << "tong ma tran: " << tong << endl;
    cout << "tong duong cheo nhau: " << tongcheo << endl;
    return 0;

}