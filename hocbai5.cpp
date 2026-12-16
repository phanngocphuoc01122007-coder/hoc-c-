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
    cout <<"ma tran:" << endl;
    for (int i = 0; i < m; i++){
        for (int j = 0; j < n; j++){
            cout << a[i][j] << " ";
        }
        cout << endl;
    }
    return 0;

}