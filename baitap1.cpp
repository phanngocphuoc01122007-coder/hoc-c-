#include <iostream>
using namespace std;

int main(){
    int n;
    int a[100];
    cout << "nhap n: ";
    cin >> n;
    for(int i = 0; i < n; i++){
        cin >> a[i];
    }
    bool doixung = true;
    for (int i = 0; i < n / 2; i++){
        if (a[i] != a[n - 1 - i]){
            doixung = false;
            break;
        }
    }
    if (doixung){
        cout << "YES" << endl;
    }else {
        cout << "NO" << endl;
    }
    return 0;
}