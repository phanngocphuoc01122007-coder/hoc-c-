#include<iostream>
using namespace std;

int main(){
    float a,b,c;
    cout <<"nhap 3 canh tam giac: ";
    cin >> a >> b >> c;

    if(a + b > c && a + c > b && b + c > a){
        if(a == b && b == c) {
            cout <<"tam giac deu\n";
        }else if(a == b || a == c || b == c){
            cout <<"tam giac can\n";
        }else if(a*a + b*b == c*c || a*a + c*c == b*b || b*b + c*c == a*a){
            cout <<"tam giac vuong\n";
        }else{
            cout <<"tam giac thuong\n";
        }
    }else{
        cout << "day ko phai tam giac\n";
    }
    return 0;
}