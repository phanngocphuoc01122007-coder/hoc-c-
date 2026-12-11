#include<iostream>
using namespace std;

int main(){
    int t;
    cin >> t;
    while(t--){
        int n;
        cin >> n;
        
        int nguyenTo = 1;
        if(n < 2) nguyenTo = 0;
        for(int i = 2; i * i <= n; i++){
            if(n % i == 0){
                nguyenTo = 0;
                break;
            }
        }
        if(nguyenTo == 1) cout << "YES" << endl;
        else cout << "NO" << endl;
    }
    return 0;
}