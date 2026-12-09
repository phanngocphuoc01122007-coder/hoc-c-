#include<iostream> 
using namespace std;

int main(){
    int n;
    cin >> n;
    if (n < 0 || n > 12){
        cout << "N khong hop le \n";
        return 0;
    }
    long long giaithua = 1;
    for(int i = 1; i <= n; i++){
        giaithua *= i;
    }
    cout << giaithua << endl;
    return 0;
}