#include<iostream>
using namespace std;

int main(){
    int n, a[1001];
    cin >> n;

    long long S = 0;
    for (int i = 0; i < n; i++){
        cin >> a[i];
        S += a[i];
    }
    int dem = 0;
    long long sum = 0;
    for(int i = 0; i < n; i++){
        if (a[i] % 2 == 0 && (long long)a[i] * n > S){
            dem++;
            sum += a[i];
        }
    }
    cout << dem << " " << sum << endl;
    return 0;
}