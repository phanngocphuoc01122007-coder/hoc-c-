#include<iostream>
#include<iomanip>
using namespace std;

int main(){
    int a, b;
    cout << "nhap a: ";
    cin >> a;
    cout << "nhap b: ";
    cin >> b;

    if(a < 0 || b < 0 || a > 100000 || b > 100000){
        cout << "SO KO HOP LE";
        return 0;
    }
    if(b == 0){
        cout << 0;
        return 0;
    }

    cout << a + b << " " << a - b << " " << a * b << " "
         << fixed << setprecision(2) << (double)a / b << " " << a % b;

    return 0;
}