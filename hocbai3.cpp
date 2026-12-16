#include <iostream>
using namespace std;

int main() {
    int n;
    int a[100];
    cout << "Nhap so n: ";
    cin >> n;

    cout << "Nhap " << n << " so: ";
    for (int i = 0; i < n; i++) {
        cin >> a[i];
    }

    for (int i = 0; i < n - 1; i++) {
       int viTriMax = i;
       for (int j = i + 1; j < n; j++){
        if (a[j] > a[viTriMax]){
            viTriMax = j;
        }
       }
       int tam = a[i];
       a[i] = a[viTriMax];
       a[viTriMax] = tam;
    }

    for (int i = 0; i < n; i++) {
        cout << a[i];
    }
    cout << endl;

    return 0;
}